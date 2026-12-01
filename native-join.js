'use strict';
const language = navigator.language.slice(0, 2);
const strings = ({
  tr: ['Anlık Çeviri', 'Uygulamada aç', 'Bu telefonda kurulu Anlık Çeviri’yi açın ve kendi dilinizi seçin. Düğme açılmazsa önce uygulamayı bu telefona kurun, sonra mesajdaki davete dönün.', 'Görüşmeyi başlatan kişiden yeni bir davet isteyin.'],
  bg: ['Превод на живо', 'Отвори в приложението', 'Отворете инсталираното приложение и изберете езика си. Ако бутонът не го отвори, първо инсталирайте приложението на този телефон и отворете поканата отново.', 'Поискайте нова покана от събеседника.'],
  en: ['Live Translation', 'Open in app', 'Open the installed app and choose your language. If the button does not open it, install the app on this phone first, then reopen the invitation.', 'Ask your conversation partner for a new invitation.']
})[language] || ['Live Translation', 'Open in app', 'Open the installed app and choose your language. If the button does not open it, install the app on this phone first, then reopen the invitation.', 'Ask your conversation partner for a new invitation.'];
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
  const invitation = new URLSearchParams({r:room, k:key});
  const from = fragment.get('from');
  if (['tr','bg','en'].includes(from)) invitation.set('from', from);
  button.href = 'anlikceviri://join#' + invitation;
  button.hidden = false;
}
