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
Object.assign(words.tr,{
 nearHint:'Birinci telefon odayı açar. İkinci telefon tek kullanımlık davetle katılır. Yan yanayken kulaklık takın.',
 farHint:'Bir oda açıp tek kullanımlık daveti diğer telefona gönderin.',
 privacy:'Ses kısa parçalar halinde HTTPS ve Cloudflare üzerinden test Mac’ine gider. Konuşma burada yazıya çevrilir ve Google’ın yerel modeliyle çevrilir. Uçtan uca şifreleme yoktur. Örnek cümleler kullanın.',
 create:'Yeni oda aç',enter:'Daveti kullan ve katıl',exitBtn:'Görüşmeyi bitir',share:'Tek kullanımlık daveti kopyala',
 wait:'Diğer telefona daveti gönderin. Bağlantıyı ilk kullanan kişi katılır.',same:'İki telefon aynı dili seçti.',
 ended:'Görüşme sona erdi. Bu ekrandaki konuşma temizlendi.',denied:'Bu davet kullanılmış veya süresi dolmuş.',offlineEnd:'Bu telefondaki konuşma temizlendi. Sunucuya ulaşılamazsa oda bağlantı zaman aşımıyla kapanır.',
 newRoom:'Yeni oda aç',different:'Ev sahibinden farklı bir dil seçin.'});
Object.assign(words.bg,{
 nearHint:'Първият телефон отваря стаята. Вторият влиза с еднократната покана. Използвайте слушалки.',
 farHint:'Отворете стая и изпратете еднократната покана на другия телефон.',
 privacy:'Речта минава през HTTPS и Cloudflare до тестовия Mac. Там се разпознава и превежда с локален модел на Google. Няма криптиране от край до край. Използвайте примерни изречения.',
 create:'Отворете нова стая',enter:'Използвайте поканата',exitBtn:'Завършете разговора',share:'Копирайте еднократната покана',
 wait:'Изпратете поканата на втория телефон. Първият, който я използва, влиза.',same:'Двата телефона избраха един и същ език.',
 ended:'Разговорът приключи. Съдържанието на този екран е изчистено.',denied:'Поканата е използвана или е изтекла.',offlineEnd:'Съдържанието на този телефон е изчистено. При липса на връзка стаята се затваря след изтичане на времето за изчакване.',
 newRoom:'Нова стая',different:'Изберете език, различен от този на домакина.'});
Object.assign(words.en,{
 nearHint:'Open a room on one phone and use its single-use invitation on the second. Wear headphones when sitting together.',
 farHint:'Open a room and send its single-use invitation to the other phone.',
 privacy:'Audio travels in short turns over HTTPS through Cloudflare to the test Mac. Speech recognition and Google’s translation model run there. This is not end-to-end encrypted. Use sample phrases.',
 create:'Create a room',enter:'Use invitation and join',exitBtn:'End conversation',share:'Copy single-use invitation',
 wait:'Send the invitation to the second phone. The first person to use it joins.',same:'Both phones chose the same language.',
 ended:'The conversation ended. Its contents were cleared from this screen.',denied:'This invitation was used or has expired.',offlineEnd:'This phone was cleared. If the server cannot be reached, the room closes after the connection timeout.',
 newRoom:'Create a new room',different:'Choose a language different from the host’s.'});
Object.assign(words.tr,{
 talk:'🎙 Otomatik konuşmayı başlat',finish:'Mikrofonu duraklat',
 limit:'Mikrofon açıkken sırayla konuşun. Kısa bir sessizlikte sözünüz otomatik gönderilir.',
 ready:'Hazır olduğunuzda mikrofonu başlatın.',listening:'Mikrofon açık · Sizi dinliyor',recording:'Konuşmanız algılandı…',
 paused:'Mikrofon kapalı.',playing:'Çeviri okunuyor · Mikrofon beklemede',starting:'Mikrofon açılıyor…'});
Object.assign(words.bg,{
 talk:'🎙 Започнете автоматичен разговор',finish:'Пауза на микрофона',
 limit:'Говорете последователно. След кратка пауза репликата се изпраща автоматично.',
 ready:'Включете микрофона, когато сте готови.',listening:'Микрофонът е включен · Слушане',recording:'Засечена е реч…',
 paused:'Микрофонът е изключен.',playing:'Преводът се възпроизвежда · Микрофонът изчаква',starting:'Включване на микрофона…'});
Object.assign(words.en,{
 talk:'🎙 Start hands-free',finish:'Pause microphone',
 limit:'Take turns speaking. After a short silence your turn is sent automatically.',
 ready:'Start the microphone when you are ready.',listening:'Mic on · Listening',recording:'Speech detected…',
 paused:'Microphone off.',playing:'Playing translation · Mic paused',starting:'Opening microphone…'});
const w=k=>words[el('ui').value][k];
const note=k=>{el('notice').textContent=k?w(k):''};
const activity=k=>{el('activity').textContent=k?w(k):''};
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
function initialInvitation(){
 const params=new URLSearchParams(location.hash.slice(1));
 return {room:params.get('r'),key:params.get('k'),mode:params.get('mode')==='far'?'far':'near'};
}
let {room,key,mode}=initialInvitation();
let guest=Boolean(room||key),expired=false,client=hex(16),token=null;
let sessionRequests=new AbortController(),viewEpoch=0,lastContact=0,watchdog;
function forgetURL(){history.replaceState(null,'',location.pathname+location.search)}
function invitationURL(){
 const url=new URL(location.href);
 url.hash=new URLSearchParams({r:room,k:key,mode});
 return url.href;
}
const state={joined:false,joining:false,active:false,busy:false,peer:null,seq:0,generation:0,last:null};
let timer,context,player,playGeneration=0,sendID,sendContent;
let microphone=null;
function render(){
 document.documentElement.lang=el('ui').value;
 for(const id of ['brand','title','near','far','myLabel','privacy','enter','exitBtn','share','shareLabel','limit','typeLabel','send','subtitles','repeat'])el(id).textContent=w(id);
 el('modeHelp').textContent=w(mode==='far'?'farHint':'nearHint');
 for(const id of ['near','far'])el(id).setAttribute('aria-pressed',String(mode===id));
 el('identity').textContent=names[el('lang').value];
 el('peer').textContent=state.peer?(state.peer===el('lang').value?w('same'):w('peer')+' · '+names[state.peer]):w('wait');
 el('talk').textContent=w(microphone?'finish':'talk');
 el('talk').setAttribute('aria-pressed',String(Boolean(microphone)));
 el('talk').classList.toggle('recording',state.active);
 const allowed=state.joined&&state.peer&&state.peer!==el('lang').value&&!state.busy;
 el('talk').disabled=!allowed&&!microphone;
 el('send').disabled=!allowed||state.active||!el('draft').value.trim();
 el('enter').textContent=w(guest?'enter':'create');
 el('enter').disabled=state.joining||expired;
 el('newRoom').textContent=w('newRoom');el('newRoom').hidden=!expired;
 el('lang').disabled=state.joining;
 el('share').hidden=guest||!key||Boolean(state.peer);
 el('repeat').disabled=!state.last||state.active;
 el('entrance').hidden=state.joined;el('session').hidden=!state.joined;el('transcript').hidden=!state.joined;
}
async function request(path,data={},timeout=18000){
 const auth=path==='/room'?{client}:path==='/join'?{client,room,key}:{client,room,token};
 const response=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({...auth,...data}),signal:AbortSignal.any([sessionRequests.signal,AbortSignal.timeout(timeout)])});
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
 if(!state.joined||gen!==state.generation||document.hidden)return;
 if(!context||context.state!=='running'){activity('blocked');return}
 const playToken=playGeneration;
 try{
  const res=await request('/speak',{text:msg.text,language:msg.language});
  const buffer=await context.decodeAudioData(await res.arrayBuffer());
  if(!state.joined||gen!==state.generation||playToken!==playGeneration||document.hidden)return;
  const source=context.createBufferSource();
  source.buffer=buffer;source.connect(context.destination);player=source;
  activity('playing');
  await new Promise(resolve=>{source.onended=resolve;source.start()});
  source.disconnect();
  if(player===source)player=null;
  if(gen===state.generation&&microphone&&!state.busy)activity('listening');

 }catch{if(gen===state.generation)activity('blocked')}
}
let playback=Promise.resolve();
function queueAudio(msg){
 const gen=state.generation,epoch=viewEpoch;
 playback=playback.then(()=>{if(gen===state.generation&&epoch===viewEpoch)return play(msg,gen)}).catch(()=>{});
}
function cancelSound(){playGeneration++;if(player){try{player.stop()}catch{}player=null}}
function wipeContent(){
 viewEpoch++;
 stopMicrophone();
 cancelSound();playback=Promise.resolve();state.active=false;state.last=null;sendID=sendContent=null;
 el('draft').value='';el('log').replaceChildren();el('shareURL').value='';el('shareFallback').hidden=true;
 activity('');
}
function clean(){
 state.generation++;sessionRequests.abort();sessionRequests=new AbortController();
 clearTimeout(timer);clearInterval(watchdog);wipeContent();
 if(context){context.close().catch(()=>{});context=null}
 state.joined=false;state.joining=false;state.peer=null;state.busy=false;state.seq=0;
 room=key=token=null;client=hex(16);guest=false;expired=false;forgetURL();render();
}
function endRoom(background=false){
 if(!state.joined)return;
 const body=JSON.stringify({room,client,token});
 const ending=fetch(API+'/leave',{method:'POST',headers:{'Content-Type':'application/json'},
   body,cache:'no-store',keepalive:true,signal:AbortSignal.timeout(6000)});
 clean();const gen=state.generation;note('ended');
 ending.then(res=>{if(!res.ok&&![404,410].includes(res.status))throw Error()})
   .catch(()=>{if(!background&&gen===state.generation&&!state.joined)note('offlineEnd')});
}
async function poll(gen){
 if(!state.joined||state.generation!==gen)return;
 try{
  const data=await json('/poll',{after:state.seq});
  if(state.generation!==gen)return;
  lastContact=Date.now();
  state.peer=data.peerLanguage||null;
  if(state.peer){key=null;el('shareURL').value='';el('shareFallback').hidden=true}
  render();
  for(const msg of data.messages||[]){if(document.hidden)break;if(msg.seq<=state.seq)continue;state.seq=msg.seq;state.last=msg;line(msg.text,msg.language,false);render();queueAudio(msg)}
  if(el('notice').dataset.offline){delete el('notice').dataset.offline;note('')}
 }catch(e){if(gen!==state.generation)return;if([403,404,410].includes(e.status)){clean();note('ended');return}note('error');el('notice').dataset.offline='1'}
 if(gen===state.generation)timer=setTimeout(()=>poll(gen),1100);
}
el('newRoom').onclick=()=>{clean();note('')};
el('enter').onclick=async()=>{
 if(state.joining||state.joined||expired)return;
 unlock();state.joining=true;render();note('pending');const gen=state.generation;
 try{
  const data=await json(guest?'/join':'/room',{language:el('lang').value});
  if(gen!==state.generation)return;
  if(!data.token||(!guest&&(!data.room||!data.key)))throw Error();
  if(guest){key=null;forgetURL()}else{room=data.room;key=data.key}
  token=data.token;state.joined=true;state.joining=false;state.peer=data.peerLanguage;
  note('');activity('ready');render();lastContact=Date.now();
  watchdog=setInterval(()=>{if(state.joined&&Date.now()-lastContact>25000)endRoom()},2000);
  poll(++state.generation);
 }catch(e){
  if(gen!==state.generation)return;
  state.joining=false;
  if(guest&&[400,403,404,409,410].includes(e.status)){expired=true;room=key=null;forgetURL();note('denied')}
  else note(e.status===422?'different':'error');
  render();
 }
};
el('exitBtn').onclick=()=>endRoom();
async function sendText(text,gen){
 if(!text.trim()||gen!==state.generation)return;
 activity('translating');el('draft').value=text;
 if(sendContent!==text||!sendID){sendContent=text;sendID=hex(12)}
 try{
  await json('/send',{text,id:sendID},35000);
  if(gen!==state.generation)return;
  if(!document.hidden)line(text,el('lang').value,true);el('draft').value='';sendID=sendContent=null;activity('sent');note('');
 }catch(e){if(gen===state.generation){activity('');note(e.status===409?'missing':'retry')}}
}
el('send').onclick=async()=>{if(state.busy||!state.joined)return;unlock();state.busy=true;render();try{await sendText(el('draft').value.trim(),state.generation)}finally{state.busy=false;render()}};
el('draft').oninput=render;
function stopMicrophone(){
 const current=microphone;
 microphone=null;state.active=false;
 current?.stop();
}
el('talk').onclick=async()=>{
 if(microphone){stopMicrophone();activity('paused');render();return}
 if(!state.joined||!state.peer||state.busy)return;
 unlock();note('');
 const gen=state.generation;
 const current=new HandsFreeInput(context,{
  isBlocked:()=>microphone!==current||document.hidden||state.busy||Boolean(player),
  onVoice:speaking=>{
   if(microphone!==current)return;
   state.active=speaking;render();
   if(speaking)activity('recording');
  },
  onError:()=>{
   if(microphone===current){stopMicrophone();activity('paused');note('mic');render()}
  },
  onSegment:async blob=>{
   if(microphone!==current||gen!==state.generation)return;
   state.busy=true;render();activity('heard');
   try{
    const audio=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=fail;reader.readAsDataURL(blob)});
    if(microphone!==current)return;
    const result=await json('/transcribe',{audio,mime:blob.type},90000);
    if(microphone!==current||gen!==state.generation)return;
    const text=(result.text||'').trim();
    if(text)await sendText(text.slice(0,400),gen);
   }catch(e){if(microphone===current&&e.status!==422)note('error')}
   finally{
    if(gen===state.generation){state.busy=false;render();if(microphone===current&&!player)activity('listening')}
   }
  }
 });
 microphone=current;activity('starting');render();
 try{
  await current.start();
  if(microphone===current){activity('listening');render()}
 }catch{
  if(microphone===current){stopMicrophone();activity('paused');note('mic');render()}
 }
};
el('share').onclick=async()=>{
 if(!state.joined||!key||guest||state.peer)return;
 const gen=state.generation,url=invitationURL();
 try{await navigator.clipboard.writeText(url);if(gen===state.generation&&key)note('copied')}
 catch{if(gen!==state.generation||!key)return;el('shareFallback').hidden=false;el('shareURL').value=url;el('shareURL').select();note('shareFail')}
};
el('repeat').onclick=()=>{unlock();if(state.last)queueAudio(state.last)};
for(const id of ['near','far'])el(id).onclick=()=>{mode=id;render()};
el('ui').onchange=()=>{if(!state.joined)el('lang').value=el('ui').value;render()};
el('lang').onchange=render;
window.addEventListener('pagehide',()=>{if(state.joined)endRoom(true);else if(state.joining)clean()});
window.addEventListener('offline',()=>{if(state.joined)endRoom()});
document.addEventListener('visibilitychange',()=>{
 if(!state.joined)return;
 if(document.hidden){wipeContent();render()}
 else if(Date.now()-lastContact>25000)endRoom();
});
const preferred=navigator.language?.slice(0,2);
if(names[preferred])el('ui').value=el('lang').value=preferred;
render();
