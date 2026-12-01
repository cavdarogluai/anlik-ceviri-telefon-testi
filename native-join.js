'use strict';
const language = navigator.language.slice(0, 2);
const strings = ({
  tr: ['Anlık Çeviri', 'Uygulamada aç', 'Mikrofon izni görüşme uygulamasında sorulur.', 'Görüşmeyi başlatan kişiden yeni bir davet isteyin.'],
  bg: ['Превод на живо', 'Отвори в приложението', 'Приложението ще поиска достъп до микрофона.', 'Поискайте нова покана от събеседника.'],
  en: ['Live Translation', 'Open in app', 'The app will ask for microphone access.', 'Ask your conversation partner for a new invitation.']
})[language] || ['Live Translation', 'Open in app', 'The app will ask for microphone access.', 'Ask your conversation partner for a new invitation.'];
const fragment = new URLSearchParams(location.hash.slice(1));
const room = fragment.get('r');
const key = fragment.get('k');
history.replaceState(null, '', location.pathname);
document.documentElement.lang = ['bg','tr'].includes(language) ? language : 'en';
document.title = document.querySelector('h1').textContent = strings[0];
const valid = /^[0-9a-f]{32}$/.test(room || '') && /^[0-9a-f]{64}$/.test(key || '');
document.getElementById('help').textContent = strings[valid ? 2 : 3];
if (valid) {
  const button = document.getElementById('open');
  button.textContent = strings[1];
  button.href = 'anlikceviri://join#' + new URLSearchParams({r:room, k:key});
  button.hidden = false;
}
