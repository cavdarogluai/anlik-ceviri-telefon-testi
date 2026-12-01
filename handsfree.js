/* Capture each utterance as mono PCM WAV for the room's speech recognition service. */
(() => {
  'use strict';

  const PRE_ROLL = 0.26;
  const ATTACK = 0.075;
  const MIN_VOICE = 0.15;
  const END_SILENCE = 0.75;
  const MAX_DURATION = 12;
  const PLAYBACK_TAIL = 0.35;

  function waveBlob(frames, sourceRate) {
    const length = frames.reduce((sum, frame) => sum + frame.length, 0);
    const input = new Float32Array(length);
    let offset = 0;
    for (const frame of frames) {
      input.set(frame, offset);
      offset += frame.length;
    }
    const rate = Math.min(16000, sourceRate);
    const count = Math.floor(length * rate / sourceRate);
    const buffer = new ArrayBuffer(44 + count * 2);
    const view = new DataView(buffer);
    const tag = (at, text) => {
      for (let i = 0; i < text.length; i++) view.setUint8(at + i, text.charCodeAt(i));
    };
    tag(0, 'RIFF');
    view.setUint32(4, buffer.byteLength - 8, true);
    tag(8, 'WAVE');
    tag(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    tag(36, 'data');
    view.setUint32(40, count * 2, true);
    let index = 0;
    for (let i = 0; i < count; i++) {
      const next = Math.floor((i + 1) * sourceRate / rate);
      let sum = 0;
      const start = index;
      while (index < next) sum += input[index++];
      const value = Math.max(-1, Math.min(1, sum / (next - start)));
      view.setInt16(44 + i * 2, Math.round(value * (value < 0 ? 32768 : 32767)), true);
    }
    return new Blob([buffer], {type: 'audio/wav'});
  }

  class HandsFreeInput {
    constructor(audioContext, {onSegment, onError = () => {}, onVoice = () => {}, isBlocked = () => false}) {
      this.context = audioContext;
      this.onSegment = onSegment;
      this.onError = onError;
      this.onVoice = onVoice;
      this.isBlocked = isBlocked;
      this.closed = false;
      this.sending = false;
      this.voicing = false;
      this.noise = 0.0025;
      this.tail = 0;
      this.resetFrames();
    }

    start() {
      if (this.closed) return Promise.reject(new Error('Microphone capture has ended'));
      if (!this.pending) this.pending = this.open();
      return this.pending;
    }

    async open() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({audio: {
          channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true
        }});
        if (this.closed) {
          stream.getTracks().forEach(track => track.stop());
          throw new DOMException('Microphone capture has ended', 'AbortError');
        }
        this.stream = stream;
        for (const track of stream.getAudioTracks()) {
          track.onended = () => this.fail(new Error('Microphone disconnected'));
        }
        // ScriptProcessor also works on mobile browsers that restrict worklet modules.
        this.source = this.context.createMediaStreamSource(stream);
        this.processor = this.context.createScriptProcessor(1024, 1, 1);
        this.silentOutput = this.context.createGain();
        this.silentOutput.gain.value = 0;
        this.processor.onaudioprocess = event => {
          if (this.closed) return;
          try {
            this.consume(event.inputBuffer.getChannelData(0));
          } catch (error) {
            this.fail(error);
          }
        };
        this.source.connect(this.processor);
        this.processor.connect(this.silentOutput);
        this.silentOutput.connect(this.context.destination);
        if (this.context.state === 'suspended') await this.context.resume();
        if (this.closed) throw new DOMException('Microphone capture has ended', 'AbortError');
      } catch (error) {
        this.fail(error);
        throw error;
      }
    }

    fail(error) {
      if (this.closed) return;
      this.stop();
      this.onError(error);
    }

    resetFrames() {
      this.pre = [];
      this.preSamples = 0;
      this.frames = [];
      this.samples = 0;
      this.attack = 0;
      this.voiceTime = 0;
      this.silence = 0;
      if (this.voicing) {
        this.voicing = false;
        this.onVoice(false);
      }
    }

    consume(frame) {
      const rate = this.context.sampleRate;
      const duration = frame.length / rate;
      if (this.sending || this.isBlocked()) {
        this.tail = PLAYBACK_TAIL;
        if (this.pre.length || this.voicing) this.resetFrames();
        return;
      }
      if (this.tail > 0) {
        this.tail -= duration;
        return;
      }
      let power = 0;
      for (const value of frame) power += value * value;
      const rms = Math.sqrt(power / frame.length);
      const threshold = this.voicing ? Math.max(0.005, this.noise * 1.65) : Math.max(0.009, this.noise * 2.8);
      const voicedFrame = rms >= threshold;
      if (!this.voicing) {
        const copy = frame.slice();
        this.pre.push(copy);
        this.preSamples += copy.length;
        while (this.pre.length > 1 && this.preSamples - this.pre[0].length >= PRE_ROLL * rate) {
          this.preSamples -= this.pre.shift().length;
        }
        if (!voicedFrame) {
          this.noise += (rms - this.noise) * Math.min(1, duration / 1.3);
          this.attack = 0;
          return;
        }
        this.attack += duration;
        if (this.attack < ATTACK) return;
        this.frames = this.pre;
        this.samples = this.preSamples;
        this.pre = [];
        this.preSamples = 0;
        this.voicing = true;
        this.voiceTime = this.attack;
        this.onVoice(true);
        return;
      }
      const remaining = Math.floor(MAX_DURATION * rate) - this.samples;
      const size = Math.min(frame.length, remaining);
      this.frames.push(frame.slice(0, size));
      this.samples += size;
      if (voicedFrame) {
        this.voiceTime += size / rate;
        this.silence = 0;
      } else {
        this.silence += size / rate;
      }
      if (this.silence >= END_SILENCE || this.samples >= MAX_DURATION * rate) this.finishSegment();
    }

    finishSegment() {
      const valid = this.voiceTime >= MIN_VOICE;
      const frames = this.frames;
      this.resetFrames();
      if (!valid || this.closed || this.isBlocked()) return;
      const blob = waveBlob(frames, this.context.sampleRate);
      this.sending = true;
      // The room can invalidate an in-flight request after end/leave.
      Promise.resolve().then(() => {
        if (!this.closed && !this.isBlocked()) return this.onSegment(blob);
      }).catch(error => {
        if (!this.closed) this.onError(error);
      }).finally(() => { this.sending = false; });
    }

    stop() {
      if (this.closed) return;
      this.closed = true;
      if (this.processor) this.processor.onaudioprocess = null;
      for (const node of [this.source, this.processor, this.silentOutput]) {
        if (node) node.disconnect();
      }
      if (this.stream) {
        for (const track of this.stream.getTracks()) {
          track.onended = null;
          track.stop();
        }
      }
      this.source = this.processor = this.silentOutput = this.stream = null;
      this.resetFrames();
    }
  }

  window.HandsFreeInput = HandsFreeInput;
})();
