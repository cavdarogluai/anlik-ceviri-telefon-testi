'use strict';
// Only the test relay address is public. Room secrets stay in the invitation fragment.
const API='https://boards-setting-meant-kits.trycloudflare.com';
const el=id=>document.getElementById(id);
const names={tr:'Türkçe',bg:'Български',en:'English'};
const words={
 tr:{
 brand:'Anlık Çeviri',title:'İki telefonla konuşun',near:'💬 Yan yana',far:'🌐 Ayrı yerlerde',
 nearHint:'İkinci telefonda aynı özel oda bağlantısını açın. Kulaklık takıp sırayla konuşun.',
 farHint:'Aynı özel bağlantıyı ikinci telefona gönderin. Her telefon yalnızca çevrilmiş sesi çalar.',
 myLabel:'Konuştuğum ve dinlediğim dil',privacy:'Katılınca konuşma test sunucusunda yazıya çevrilir ve Google’ın çeviri modeliyle işlenir. Misafire yalnızca çevrilmiş metin ve ses ulaşır. İlk testte örnek cümleler kullanın.',
 enter:'Odaya katıl',exitBtn:'Ayrıl',share:'Oda bağlantısını kopyala',shareLabel:'İkinci telefonda açılacak bağlantı',
 wait:'İkinci telefon bekleniyor. Aynı oda bağlantısını paylaşın.',peer:'Bağlandı',same:'İkiniz aynı dili seçtiniz. Biriniz ayrılıp diğer dille yeniden katılabilir.',
 talk:'🎙 Konuş',finish:'■ Bitir ve gönder',limit:'En fazla 12 saniye',typeLabel:'Yazıyla gönder veya telefonda dikte et',send:'Gönder',
 subtitles:'Konuşma',repeat:'Son çeviriyi dinle',mine:'Ben',other:'Karşı taraf',ready:'Konuşmak için dokunun.',heard:'Metne dönüştürülüyor…',translating:'Çevriliyor…',recording:'Dinleniyor…',sent:'Gönderildi.',empty:'Konuşma algılanmadı. Tekrar deneyin veya yazın.',playing:'Çeviri çalınıyor.',blocked:'Sesi dinlemek için “Son çeviriyi dinle”ye dokunun.',mic:'Mikrofon açılamadı. Tarayıcı iznini kontrol edin veya klavye diktesini kullanın.',copied:'Özel oda bağlantısı kopyalandı.',error:'Test sunucusuna ulaşılamadı. Bağlantıyı kontrol edip tekrar deneyin.',full:'Bu odada iki telefon var. Yeni oda için sayfayı özel bağlantı olmadan açın.',denied:'Oda süresi dolmuş olabilir. Yeniden katılın.',retry:'Çeviri gönderilemedi. Metni tekrar gönderebilirsiniz.',pending:'Bağlanıyor…',missing:'Karşı taraf henüz bağlı değil.',shareFail:'Bağlantıyı seçip kopyalayın.'},
 bg:{
 brand:'Превод на живо',title:'Разговор с два телефона',near:'💬 Един до друг',far:'🌐 От разстояние',
 nearHint:'Отворете същата лична връзка на втория телефон. Сложете слушалки и говорете последователно.',farHint:'Изпратете личната връзка на втория телефон. Всеки чува само преведения глас.',
 myLabel:'Говоря и слушам на',privacy:'Речта се разпознава на тестовия сървър и се превежда с модел на Google. Другият участник получава преведения текст и глас. Използвайте примерни изречения.',
 enter:'Влезте в стаята',exitBtn:'Изход',share:'Копирайте връзката',shareLabel:'Връзка за втория телефон',
 wait:'Изчакване на втория телефон. Споделете личната връзка.',peer:'Свързан участник',same:'Избрали сте един език. Единият може да излезе и да избере друг.',
 talk:'🎙 Говорете',finish:'■ Край и изпращане',limit:'До 12 секунди',typeLabel:'Напишете или продиктувайте текст',send:'Изпратете',subtitles:'Разговор',repeat:'Чуйте отново',mine:'Аз',other:'Събеседник',ready:'Докоснете, за да говорите.',heard:'Разпознаване на реч…',translating:'Превеждане…',recording:'Слушане…',sent:'Изпратено.',empty:'Не се разпозна реч. Опитайте отново или напишете текст.',playing:'Възпроизвеждане на превода.',blocked:'Докоснете „Чуйте отново“.',mic:'Проверете разрешението за микрофона или използвайте диктовка от клавиатурата.',copied:'Връзката е копирана.',error:'Тестовият сървър не отговаря. Проверете връзката и опитайте отново.',full:'Стаята е пълна. За нова стая отворете страницата без личната връзка.',denied:'Влезте отново в стаята.',retry:'Преводът не бе изпратен. Изпратете текста отново.',pending:'Свързване…',missing:'Другият участник още не е свързан.',shareFail:'Изберете и копирайте връзката.'},
 en:{
 brand:'Live Translation',title:'Talk with two phones',near:'💬 Side by side',far:'🌐 Different places',
 nearHint:'Open the same private room link on the second phone. Use headphones and take turns.',farHint:'Send the private link to the second phone. Each phone plays only translated speech.',
 myLabel:'I speak and listen in',privacy:'The test server transcribes your speech and translates it with Google’s translation model. Your guest receives translated captions and speech. Use sample phrases for this test.',
 enter:'Join room',exitBtn:'Leave',share:'Copy room link',shareLabel:'Open this link on the other phone',
 wait:'Waiting for the second phone. Share this room link.',peer:'Connected',same:'Both phones chose the same language. One person can leave and rejoin with another language.',
 talk:'🎙 Speak',finish:'■ Finish and send',limit:'Up to 12 seconds',typeLabel:'Type a message or dictate with the keyboard',send:'Send',subtitles:'Conversation',repeat:'Replay last translation',mine:'Me',other:'Partner',ready:'Tap to speak.',heard:'Recognising speech…',translating:'Translating…',recording:'Listening…',sent:'Sent.',empty:'No speech recognised. Try again or type.',playing:'Playing translation.',blocked:'Tap “Replay last translation” to hear it.',mic:'Check microphone permission or use keyboard dictation.',copied:'Private room link copied.',error:'Test server unavailable. Check your connection and retry.',full:'Two phones are already in this room. Open the page without the private link for a new room.',denied:'Your room may have expired. Please rejoin.',retry:'Translation not sent. You can resend the text.',pending:'Connecting…',missing:'Your partner has not joined yet.',shareFail:'Select and copy the link.'}
};
const w=k=>words[el('ui').value][k];
const note=k=>{el('notice').textContent=k?w(k):''};
const activity=k=>{el('activity').textContent=k?w(k):''};
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
const frag=new URLSearchParams(location.hash.slice(1));
let room=frag.get('r'),key=frag.get('k'),mode=frag.get('mode')==='far'?'far':'near';
if(!/^[a-f0-9]{32}$/.test(room)||!/^[a-f0-9]{64}$/.test(key)){room=hex(16);key=hex(32)}
function setURL(){history.replaceState(null,'','#'+new URLSearchParams({r:room,k:key,mode}))}
setURL();
let client=hex(16);
try{const id='room-client-'+room;client=sessionStorage.getItem(id)||client;sessionStorage.setItem(id,client)}catch{}
const state={joined:false,joining:false,active:false,busy:false,peer:null,seq:0,generation:0,last:null};
let timer,media,recordStop,stream,context,player,playGeneration=0,sendID,sendContent;
function render(){
 document.documentElement.lang=el('ui').value;
 for(const id of ['brand','title','near','far','myLabel','privacy','enter','exitBtn','share','shareLabel','limit','typeLabel','send','subtitles','repeat'])el(id).textContent=w(id);
 el('modeHelp').textContent=w(mode==='far'?'farHint':'nearHint');
 for(const id of ['near','far'])el(id).setAttribute('aria-pressed',String(mode===id));
 el('identity').textContent=names[el('lang').value];
 el('peer').textContent=state.peer?(state.peer===el('lang').value?w('same'):w('peer')+' · '+names[state.peer]):w('wait');
 el('talk').textContent=w(state.active?'finish':'talk');
 el('talk').classList.toggle('recording',state.active);
 const allowed=state.joined&&state.peer&&state.peer!==el('lang').value&&!state.busy;
 el('talk').disabled=!allowed&&!state.active;
 el('send').disabled=!allowed||state.active||!el('draft').value.trim();
 el('enter').disabled=state.joining;
 el('repeat').disabled=!state.last||state.active;
 el('entrance').hidden=state.joined;el('session').hidden=!state.joined;el('transcript').hidden=!state.joined;
}
async function request(path,data={},timeout=18000){
 const response=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({room,key,client,...data}),signal:AbortSignal.timeout(timeout)});
 if(!response.ok){const err=Error('http');err.status=response.status;throw err}return response;
}
async function json(path,data,timeout){return (await request(path,data,timeout)).json()}
function line(text,language,mine){
 const p=document.createElement('p'),label=document.createElement('small'),span=document.createElement('span');
 label.textContent=w(mine?'mine':'other')+' · '+names[language];span.lang=language;span.textContent=text;
 p.append(label,span);el('log').prepend(p);
 if(el('log').children.length>24)el('log').lastChild.remove();
}
function unlock(){
 try{context ||= new (window.AudioContext||window.webkitAudioContext)();context.resume().catch(()=>{})}catch{}
}
async function play(msg,gen){
 if(!context||context.state!=='running'){activity('blocked');return}
 const playToken=playGeneration;
 try{
  const res=await request('/speak',{text:msg.text,language:msg.language});
  const buffer=await context.decodeAudioData(await res.arrayBuffer());
  if(!state.joined||gen!==state.generation||playToken!==playGeneration||state.active)return;
  player=context.createBufferSource();player.buffer=buffer;player.connect(context.destination);
  await new Promise(resolve=>{player.onended=resolve;player.start()});player=null;
 }catch{if(gen===state.generation)activity('blocked')}
}
let playback=Promise.resolve();
function queueAudio(msg){const gen=state.generation;playback=playback.then(()=>play(msg,gen)).catch(()=>{})}
function cancelSound(){playGeneration++;if(player){try{player.stop()}catch{}player=null}}
function clean(){
 state.generation++;state.joined=false;state.joining=false;state.peer=null;state.active=false;state.busy=false;state.last=null;
 clearTimeout(timer);clearTimeout(recordStop);if(media?.state==='recording')media.stop();stream?.getTracks().forEach(t=>t.stop());
 cancelSound();state.seq=0;sendID=sendContent=null;
 el('draft').value='';el('log').replaceChildren();el('shareFallback').hidden=true;activity('');render();
}
async function poll(gen){
 if(!state.joined||state.generation!==gen)return;
 try{
  const data=await json('/poll',{after:state.seq});
  if(state.generation!==gen)return;
  state.peer=data.peerLanguage||null;render();
  for(const msg of data.messages||[]){if(msg.seq<=state.seq)continue;state.seq=msg.seq;state.last=msg;line(msg.text,msg.language,false);render();queueAudio(msg)}
  if(el('notice').dataset.offline){delete el('notice').dataset.offline;note('')}
 }catch(e){if(gen!==state.generation)return;if([403,404,410].includes(e.status)){clean();note('denied');return}note('error');el('notice').dataset.offline='1'}
 if(gen===state.generation)timer=setTimeout(()=>poll(gen),1100);
}
el('enter').onclick=async()=>{
 unlock();state.joining=true;render();note('pending');
 try{
  await json('/room',{});const data=await json('/join',{language:el('lang').value});
  state.joined=true;state.joining=false;state.peer=data.peerLanguage;note('');activity('ready');render();poll(++state.generation);
 }catch(e){state.joining=false;render();note(e.status===409?'full':'error')}
};
el('exitBtn').onclick=async()=>{if(!state.joined)return;el('exitBtn').disabled=true;try{await json('/leave',{},4000)}catch{}finally{clean();el('exitBtn').disabled=false;note('')}};
async function sendText(text,gen){
 if(!text.trim()||gen!==state.generation)return;
 activity('translating');el('draft').value=text;
 if(sendContent!==text||!sendID){sendContent=text;sendID=hex(12)}
 try{
  await json('/send',{text,id:sendID},35000);
  if(gen!==state.generation)return;
  line(text,el('lang').value,true);el('draft').value='';sendID=sendContent=null;activity('sent');note('');
 }catch(e){if(gen===state.generation){activity('');note(e.status===409?'missing':'retry')}}
}
el('send').onclick=async()=>{if(state.busy||!state.joined)return;unlock();state.busy=true;render();try{await sendText(el('draft').value.trim(),state.generation)}finally{state.busy=false;render()}};
el('draft').oninput=render;
el('talk').onclick=async()=>{
 if(state.active){if(media?.state==='recording')media.stop();return}
 if(state.busy||!state.peer)return;
 const gen=state.generation;
 note('');unlock();cancelSound();state.busy=true;render();
 try{
  if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia)throw Error();
  const input=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
  if(gen!==state.generation){input.getTracks().forEach(t=>t.stop());return}
  stream=input;
  const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  const recorder=new MediaRecorder(input,mime?{mimeType:mime}:undefined),parts=[];
  media=recorder;recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  recorder.onstop=async()=>{
   clearTimeout(recordStop);input.getTracks().forEach(t=>t.stop());
   if(gen!==state.generation)return;
   state.active=false;state.busy=true;render();activity('heard');
   try{
    const blob=new Blob(parts,{type:recorder.mimeType});
    const audio=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=fail;reader.readAsDataURL(blob)});
    const result=await json('/transcribe',{audio,mime:blob.type},90000);
    if(gen!==state.generation)return;
    const text=(result.text||'').trim();
    if(text)await sendText(text.slice(0,400),gen);else activity('empty');
   }catch(e){if(gen===state.generation){if(e.status===422){activity('empty')}else{activity('');note('error')}}}
   finally{if(gen===state.generation){state.busy=false;render()}}
  };
  recorder.start();state.active=true;state.busy=false;activity('recording');render();
  recordStop=setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},12000);
 }catch{if(gen===state.generation){stream?.getTracks().forEach(t=>t.stop());state.busy=false;render();note('mic')}}
};
el('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);note('copied')}catch{el('shareFallback').hidden=false;el('shareURL').value=location.href;el('shareURL').select();note('shareFail')}};
el('repeat').onclick=()=>{unlock();if(state.last)queueAudio(state.last)};
for(const id of ['near','far'])el(id).onclick=()=>{mode=id;setURL();render()};
el('ui').onchange=()=>{if(!state.joined)el('lang').value=el('ui').value;render()};
el('lang').onchange=render;
window.addEventListener('pagehide',()=>{clearTimeout(timer);clearTimeout(recordStop);stream?.getTracks().forEach(t=>t.stop())});
const preferred=navigator.language?.slice(0,2);
if(names[preferred])el('ui').value=el('lang').value=preferred;
render();
