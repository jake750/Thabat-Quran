/* ============ Thabat Quran edition: an app of its own, made of Thabat's Quran part ============ */
/* 1 words · 2 pages, settings, palette, keys · 3 no reminder but the Quran's · 4 only Quran data (the split from Thabat) · 5 its own sync
   6 bringing the Quran data over from Thabat · 7 its own version, «what's new» and update notice · 8 the look (name, gear button)
   Which of Thabat's repeating timers run here: edition/timers.txt. Storage and blocked addresses: edition/shim.js. */
{
  const QED_VER=window.THABAT_QVER||'4.0.1',QED_REPO='jake750/Thabat-Quran';
  const QED_VIEWS=['quran','set'],qedNo=()=>{},qedNoP=async()=>{};
  const qedLs=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null};

  /* ---------- 1. words ---------- */
  const QED_NAME={ar:'ثبات · قرآن',en:'Thabat Quran',tr:'Thabat Kur’an'};
  const qedName=()=>QED_NAME[LANG]||QED_NAME.en;
  const QED_T={ar:{
    'pv.body':'<p><b>بياناتك على جهازك فقط.</b> «ثبات · قرآن» تطبيق مستقل بلا خادم: لا يجمع أي بيانات، ولا إعلانات فيه ولا تتبّع، ولا يقرأ بيانات ثبات ولا يغيّرها.</p><h4>ما الذي يتصل بالإنترنت؟</h4><ul><li>نصوص الروايات وصورها والتلاوات والتفاسير غير المرفقة: تُجلب من مصادرها حين تفتحها.</li><li>المزامنة (اختيارية): ملف خاص بهذا التطبيق في حسابك على GitHub، وبالرمز الذي تضعه أنت.</li><li>التحديث: يسأل GitHub مرة في اليوم عن أحدث إصدار.</li><li>مدينتك: عند ضبطها لتذكير «بعد صلاة».</li></ul><h4>الأذونات على الهاتف</h4><ul><li>الإشعارات والمنبّهات: لتذكير الورد والحفظ فقط.</li><li>الموقع: لمعرفة مدينتك إن طلبت ذلك.</li><li>الميكروفون: للتسميع والملاحظات الصوتية.</li><li>عدم الإزعاج: فقط إن طلبته أثناء القراءة بملء الشاشة. البصمة: فقط إن فعّلت قفل التطبيق.</li></ul><p>قفل التطبيق حاجز خصوصية، وليس تشفيرًا للبيانات.</p>',
    'alp.s':'إسكات تذكيرات القرآن لمدة تختارها.','sd.set_sound':'صوت خفيف مع التذكير.','qwe.fixSub':'سور تقرؤها كل يوم أو في أيام تختارها، تظهر في قائمة اليوم على صفحة القرآن.','ux7.sg.about':'رقم الإصدار والتحديثات والخصوصية.',
    'sync.sub':'اربط أجهزتك بحساب GitHub لتتزامن بيانات القرآن تلقائيًا، في ملف خاص بهذا التطبيق مستقل عن مزامنة ثبات.',
    'su.title':'مدينتك','su.intro':'تذكير الورد أو الحفظ «بعد صلاة» يحتاج مدينتك ليعرف وقت الصلاة. لا تنبيه للصلاة نفسها في هذا التطبيق.',
    'q8j.used2':'يستعمل التطبيق نحو {0} م.ب. من مساحة هذا المتصفح.',
    'qed.loc':'مدينتك لتذكير «بعد صلاة»','qed.locB':'غيّرها',
    'qed.upd':'التحديث','qed.updS':'يُفحص مرة في اليوم من صفحة إصدارات «ثبات · قرآن».','qed.updN':'الإصدار {0} جاهز، ولديك {1}.','qed.updGet':'نزّل الإصدار {0}','qed.updNews':'ما الجديد فيه',
    'qed.engine':'مبني على مصحف ثبات {0}',
    'qed.in':'انقل قرآنك من ثبات','qed.inS':'الورد والحفظ والعلامات والتدبّرات وسجلّ القراءة، من نسخة احتياطية أو من مزامنة ثبات. لا يتغيّر شيء في ثبات.','qed.inB':'انقل',
    'qed.inF':'من ملف نسخة احتياطية','qed.inG':'من مزامنة ثبات','qed.inW':'اختر من أين تُنقل بيانات القرآن. تُضاف إلى ما هنا، وتُحفظ نسخة احتياطية قبلها.',
    'qed.inGo':'انقلها','qed.inNo':'لا توجد بيانات قرآن فيها.','qed.inNoG':'لم يوجد ملف مزامنة ثبات في هذا الحساب.','qed.inTok':'اربط حساب GitHub أولًا من «المزامنة بين الأجهزة».','qed.inOk':'نُقلت بيانات القرآن','qed.inWait':'لحظة…',
    'qed.cPage':'موضع القراءة: صفحة {0}','qed.cMem':'{0} صفحة محفوظة','qed.cKh':'{0} ختمة','qed.cMk':'{0} علامة ورابط','qed.cNt':'{0} تدبّر','qed.cDay':'{0} يوم قراءة',
    'qed.old':'بيانات ما قبل الفصل','qed.oldS':'المهام والأذكار والملاحظات التي كانت هنا من مزامنة ثبات. ما زالت في ثبات، وهذه نسخة منها.','qed.oldB':'احفظها ملفًا','qed.oldD':'احذفها','qed.oldQ':'حذف هذه النسخة نهائيًا؟ لا يمكن استرجاعها من هنا.',
    'qed.new':'<ul><li>خريطة الحفظ: الجزء 30 يظهر كاملًا بصفحاته الثلاث والعشرين مهما كبّرت الواجهة.</li><li>أيقونة التطبيق على الهاتف تتبع كل ألوان الثيم.</li></ul><p>كل ما يُضغط في المصحف وأدواته صار أسهل لمسًا وأسرع استجابة:</p><ul><li>تقليب الصفحات والتكبير بإصبعين أسلس.</li><li>خريطة الحفظ تُلمس بسهولة على الهاتف، ونافذة الإعدادات تفتح أسرع.</li><li>التراجع بعد حذف علامة أو رابط بين آيتين أو تغيير في الختمة والحفظ.</li><li>لوحة المفاتيح تعمل في القوائم والنوافذ على الحاسوب، وEscape وزر الرجوع يغلقان نافذة واحدة في كل ضغطة.</li><li>أسئلة التأكيد والتسمية تظهر داخل التطبيق.</li></ul><p><b>ومن الإصدار 4.0.0: صار «ثبات · قرآن» تطبيقًا مستقلًا.</b></p><ul><li>للقرآن وحده: زالت مهمة سورة الملك وسورة الكهف والأذكار والصلوات والمهام والمؤقّت وكل تنبيهاتها. بقي تذكير الورد والحفظ، وتغيّره أو توقفه من إعدادات القرآن.</li><li>مزامنة خاصة به في ملف مستقل عن ثبات، وتبقى أجهزتك مربوطة.</li><li>«انقل قرآنك من ثبات» في إعدادات الحفظ والنسخ الاحتياطي.</li><li>إصدارات خاصة به، وإشعار حين يصدر تحديث.</li><li>المختصر في التفسير مرفق ويعمل بلا إنترنت، ورأس جديد لورقة التفسير على الهاتف.</li><li>بحث عن الآيات التي تبدأ بكلمة أو تنتهي بها، وما يشبه كل آية في المصحف مع المقارنة.</li><li>شريط الجزء يتبع الصفحة المعروضة، وسهما التقليب يختفيان بعد أول تقليب بالسحب.</li></ul>'
  },en:{
    'pv.body':'<p><b>Your data stays on your device.</b> Thabat Quran is an app of its own with no server: it collects nothing, has no ads or tracking, and neither reads nor changes Thabat’s data.</p><h4>What goes online?</h4><ul><li>Texts and pictures of the riwayat, recitations and the tafsirs that do not come with the app: fetched from their sources when you open them.</li><li>Sync (optional): this app’s own private file on your GitHub account, with the token you provide.</li><li>Updates: GitHub is asked once a day for the latest version.</li><li>Your city: when you set it for an “after a prayer” reminder.</li></ul><h4>Phone permissions</h4><ul><li>Notifications and alarms: the wird and hifz reminders only.</li><li>Location: to find your city, if you ask.</li><li>Microphone: reciting from memory and voice notes.</li><li>Do Not Disturb: only if you ask for it while reading full screen. Fingerprint: only if you turn on the app lock.</li></ul><p>The app lock is a privacy screen, not data encryption.</p>',
    'alp.s':'Silence the Quran reminders for a while.','sd.set_sound':'A soft sound with the reminder.','qwe.fixSub':'Surahs you read every day or on days you choose; they show in today’s list on the Quran page.','ux7.sg.about':'Version, updates and privacy.',
    'sync.sub':'Link your devices through GitHub so your Quran data syncs automatically, in a file of this app’s own, apart from Thabat’s sync.',
    'su.title':'Your city','su.intro':'A wird or hifz reminder “after a prayer” needs your city to know the prayer time. This app never alerts you for the prayer itself.',
    'q8j.used2':'The app uses about {0} MB of this browser’s storage.',
    'qed.loc':'Your city for “after a prayer”','qed.locB':'Change',
    'qed.upd':'Updates','qed.updS':'Checked once a day on the Thabat Quran releases page.','qed.updN':'Version {0} is ready, you have {1}.','qed.updGet':'Download {0}','qed.updNews':'What’s new in it',
    'qed.engine':'Built on the mushaf of Thabat {0}',
    'qed.in':'Bring your Quran data from Thabat','qed.inS':'Wird, hifz, marks, tadabbur notes and reading log, from a backup file or Thabat’s sync. Nothing changes in Thabat.','qed.inB':'Bring it',
    'qed.inF':'From a backup file','qed.inG':'From Thabat’s sync','qed.inW':'Choose where the Quran data comes from. It is added to what is here, after a backup.',
    'qed.inGo':'Bring it over','qed.inNo':'There is no Quran data in it.','qed.inNoG':'This account has no Thabat sync file.','qed.inTok':'Link your GitHub account first, under “Sync between devices”.','qed.inOk':'Quran data brought over','qed.inWait':'One moment…',
    'qed.cPage':'Reading position: page {0}','qed.cMem':'Memorised pages: {0}','qed.cKh':'Khatmas: {0}','qed.cMk':'Marks and links: {0}','qed.cNt':'Tadabbur notes: {0}','qed.cDay':'Reading days: {0}',
    'qed.old':'Data from before the split','qed.oldS':'Tasks, adhkar and notes that came here through Thabat’s sync. They are still in Thabat; this is a copy.','qed.oldB':'Save as a file','qed.oldD':'Delete','qed.oldQ':'Delete this copy for good? It cannot be brought back from here.',
    'qed.new':'<ul><li>The hifz map: juz 30 shows all its 23 pages at any interface zoom.</li><li>The app’s icon on the phone follows every theme colour.</li></ul><p>Everything you press in the mushaf and its tools is easier to hit and answers faster:</p><ul><li>Turning pages and zooming with two fingers are smoother.</li><li>The hifz map is easy to touch on the phone, and the settings window opens faster.</li><li>Undo after deleting a bookmark or a link between two ayat, or changing the khatma or the hifz.</li><li>The keyboard works in menus and windows on the PC, and Escape and the Back button close one window for each press.</li><li>Questions and names are asked inside the app.</li></ul><p><b>Since 4.0.0, Thabat Quran is an app of its own.</b></p><ul><li>Only the Quran: the Surat al-Mulk and al-Kahf tasks, adhkar, prayers, tasks, the timer and all their alerts are gone. The wird and hifz reminders stay; change them or turn them off in the Quran settings.</li><li>Its own sync, in a file apart from Thabat’s. Your devices stay linked.</li><li>“Bring your Quran data from Thabat” in the backup settings.</li><li>Its own versions, and a notice when an update comes out.</li><li>Al-Mukhtasar comes with the app and works offline, and the tafsir sheet has a new head on the phone.</li><li>Search for ayat that start or end with a word, and see what resembles each ayah, side by side.</li><li>The juz bar follows the page on the screen, and the turn arrows leave after your first swipe.</li></ul>'
  },tr:{
    'pv.body':'<p><b>Verilerin cihazında kalır.</b> Thabat Kur’an, sunucusu olmayan ayrı bir uygulamadır: hiçbir şey toplamaz, reklam ve izleme yoktur, Thabat’ın verilerini okumaz ve değiştirmez.</p><h4>İnternete ne gider?</h4><ul><li>Uygulamayla gelmeyen rivayet metinleri ve görselleri, tilavetler ve tefsirler: açtığında kaynaklarından alınır.</li><li>Eşitleme (isteğe bağlı): verdiğin belirteçle GitHub hesabında bu uygulamaya ait özel bir dosya.</li><li>Güncelleme: en son sürüm günde bir kez GitHub’a sorulur.</li><li>Şehrin: “namazdan sonra” hatırlatması için ayarladığında.</li></ul><h4>Telefon izinleri</h4><ul><li>Bildirimler ve alarmlar: yalnızca vird ve hıfz hatırlatmaları.</li><li>Konum: istersen şehrini bulmak için.</li><li>Mikrofon: ezberden okuma ve sesli notlar.</li><li>Rahatsız Etmeyin: yalnızca tam ekran okurken istersen. Parmak izi: yalnızca uygulama kilidini açarsan.</li></ul><p>Uygulama kilidi bir gizlilik ekranıdır, veri şifrelemesi değildir.</p>',
    'alp.s':'Kur’an hatırlatmalarını bir süre sustur.','sd.set_sound':'Hatırlatmayla birlikte hafif bir ses.','qwe.fixSub':'Her gün veya seçtiğin günlerde okuduğun sureler; Kur’an sayfasındaki bugünkü listede görünür.','ux7.sg.about':'Sürüm, güncellemeler ve gizlilik.',
    'sync.sub':'Kur’an verilerinin kendiliğinden eşitlenmesi için cihazlarını GitHub üzerinden bağla; bu uygulamanın kendi dosyasında, Thabat’ın eşitlemesinden ayrı.',
    'su.title':'Şehrin','su.intro':'“Namazdan sonra” vird veya hıfz hatırlatması, namaz vaktini bilmek için şehrine ihtiyaç duyar. Bu uygulama namazın kendisi için uyarı vermez.',
    'q8j.used2':'Uygulama bu tarayıcının depolamasından yaklaşık {0} MB kullanıyor.',
    'qed.loc':'“Namazdan sonra” için şehrin','qed.locB':'Değiştir',
    'qed.upd':'Güncelleme','qed.updS':'Günde bir kez Thabat Kur’an sürümler sayfasından denetlenir.','qed.updN':'{0} sürümü hazır, sende {1} var.','qed.updGet':'{0} sürümünü indir','qed.updNews':'Yenilikler',
    'qed.engine':'Thabat {0} mushafı üzerine kurulu',
    'qed.in':'Kur’an verilerini Thabat’tan getir','qed.inS':'Vird, hıfz, işaretler, tedebbür notları ve okuma kaydı; bir yedek dosyasından veya Thabat eşitlemesinden. Thabat’ta hiçbir şey değişmez.','qed.inB':'Getir',
    'qed.inF':'Yedek dosyasından','qed.inG':'Thabat eşitlemesinden','qed.inW':'Kur’an verilerinin nereden geleceğini seç. Önce yedek alınır, sonra buradakilere eklenir.',
    'qed.inGo':'Getir','qed.inNo':'İçinde Kur’an verisi yok.','qed.inNoG':'Bu hesapta Thabat eşitleme dosyası yok.','qed.inTok':'Önce “Cihazlar arası eşitleme” altında GitHub hesabını bağla.','qed.inOk':'Kur’an verileri getirildi','qed.inWait':'Bir an…',
    'qed.cPage':'Okuma yeri: {0}. sayfa','qed.cMem':'Ezberlenen sayfa: {0}','qed.cKh':'Hatim: {0}','qed.cMk':'İşaret ve bağlantı: {0}','qed.cNt':'Tedebbür notu: {0}','qed.cDay':'Okuma günü: {0}',
    'qed.old':'Ayrılmadan önceki veriler','qed.oldS':'Thabat eşitlemesiyle buraya gelen görevler, zikirler ve notlar. Hâlâ Thabat’talar; bu bir kopyadır.','qed.oldB':'Dosya olarak kaydet','qed.oldD':'Sil','qed.oldQ':'Bu kopya kalıcı olarak silinsin mi? Buradan geri getirilemez.',
    'qed.new':'<ul><li>Hıfz haritası: 30. cüz, arayüz ne kadar büyütülürse büyütülsün 23 sayfasının tamamını gösterir.</li><li>Uygulamanın telefondaki simgesi bütün tema renklerini izler.</li></ul><p>Mushafta ve araçlarında bastığın her şeye dokunmak daha kolay, yanıtı daha hızlı:</p><ul><li>Sayfa çevirme ve iki parmakla yakınlaştırma daha akıcı.</li><li>Hıfz haritasına telefonda dokunmak kolay, ayarlar penceresi daha hızlı açılıyor.</li><li>Bir yer imini veya iki ayet arasındaki bağlantıyı silince, hatimi veya hıfzı değiştirince geri alabilirsin.</li><li>Bilgisayarda klavye menülerde ve pencerelerde çalışıyor; Escape ve Geri tuşu her basışta tek pencere kapatıyor.</li><li>Onay ve ad soruları uygulamanın içinde soruluyor.</li></ul><p><b>4.0.0 sürümünden beri Thabat Kur’an ayrı bir uygulama.</b></p><ul><li>Yalnızca Kur’an: Mülk ve Kehf suresi görevleri, zikirler, namazlar, görevler, zamanlayıcı ve bütün uyarıları kaldırıldı. Vird ve hıfz hatırlatmaları kaldı; Kur’an ayarlarından değiştirebilir veya kapatabilirsin.</li><li>Thabat’tan ayrı bir dosyada kendi eşitlemesi. Cihazların bağlı kalır.</li><li>Yedekleme ayarlarında “Kur’an verilerini Thabat’tan getir”.</li><li>Kendi sürümleri ve güncelleme çıktığında bildirimi.</li><li>El-Muhtasar tefsiri uygulamayla gelir ve çevrimdışı çalışır; telefonda tefsir sayfasının yeni bir başlığı var.</li><li>Bir kelimeyle başlayan veya biten ayetleri ara, her ayete benzeyenleri yan yana gör.</li><li>Cüz çubuğu ekrandaki sayfayı izler, çevirme okları ilk kaydırmadan sonra gizlenir.</li></ul>'
  }};
  /* Thabat's own strings say «ثبات» / «Thabat» where this app is meant */
  const QED_NM={ar:['ثبات',/(^|[^\u0621-\u064A])ثبات(?![\u0621-\u064A]| · قرآن)/g,'$1ثبات · قرآن'],en:['Thabat',/(?<!Download\/)Thabat(?! Quran|[-/])/g,'Thabat Quran'],tr:['Thabat',/(?<!Download\/)Thabat(?! Kur|[-/])/g,'Thabat Kur’an']};
  {const _t=t;t=function(k,...a){if(k==='app')return qedName();
    const D=QED_T[LANG]||QED_T.en;let v=D[k];if(v===undefined&&k.startsWith('qed.'))v=QED_T.en[k];
    if(v!==undefined)return a.length?v.replace(/\{(\d)\}/g,(m,i)=>a[i]===undefined?m:a[i]):v;
    let r=_t(k,...a.map(x=>x===APP_VER?QED_VER:x));const N=QED_NM[LANG]||QED_NM.en;
    if(typeof r==='string'&&r.includes(N[0]))r=r.replace(N[1],N[2]);return r}}

  /* ---------- 2. pages, settings, palette, keys ---------- */
  /* every way into another page (links, shortcuts, the palette, notifications) lands on the Quran */
  {const _sv=showView;showView=function(v,...a){if(!QED_VIEWS.includes(v))v='quran';return _sv(v,...a)}}
  /* settings: only the groups that matter here */
  const QED_SG=new Set(['gen','look','quran','priv','backup','about']);
  for(const row of SETG){for(let i=row.length-1;i>=0;i--)if(!QED_SG.has(row[i].k))row.splice(i,1)}
  for(let i=SETG.length-1;i>=0;i--)if(!SETG[i].length)SETG.splice(i,1);
  const qedCards=()=>new Set(SETG.flat().flatMap(g=>g.cards));
  sgAll=function(){return SETG};
  /* and inside those groups, the rows about Thabat's other pages, the PC helper and Thabat's own updates and sharing */
  const QED_ROWS=['set.dict','cth.t','set.sw','set.simple','ar.t','set.tips','tdc.l','pdlv.l','acr.t','tkf.set','tk13.perS','tkn.set','rcw.t','rc.list','tdl.set','ol.l','wk.l','nv.t','uu.t','pv3.cmd',
    'ws.l','k14.hrL','auto.tray','auto.t','set.tn','set.dnd','pcn.s','shr.t','upd2.t','upd.t','srv.upd','vers.t','jrn.t','demo.t','cd13.more','su6.t','k14.mvT','obs2.t','imp.t','set.ytKey','bk.wk','and.s','mlk.l','mp.set'];
  const qedLab=l=>{const k=l.querySelector('[data-i18n]')||l;return k.textContent.trim()};
  const QED_IDS=['mpRow','trashBtn','lngHelp'];
  const qedHid=(f,l,R)=>R.has(l.textContent.trim())||R.has(qedLab(l))||QED_IDS.some(i=>f.id===i||f.querySelector('#'+i));
  /* the backup and Quran cards are short here: every row shows, none waits under «advanced options»; elsewhere that button counts only the rows of this app */
  try{delete SGA_MAIN['set.backup'];delete SGA_MAIN['set.quran']}catch(e){}
  function qedSetHide(){try{const K=qedCards(),R=new Set(QED_ROWS.map(k=>t(k)));setCards().forEach(c=>{c.classList.toggle('qedoff',!K.has(sgKey(c)));
    c.querySelectorAll('.field').forEach(f=>{const l=f.querySelector('label');if(l)f.classList.toggle('qedoff',qedHid(f,l,R))});
    const b=c.querySelector(':scope>.sgabtn');if(b){const n=c.querySelectorAll(':scope>.sga-x:not(.qedoff)').length;b.hidden=!n;if(n&&!c.classList.contains('sga-on'))b.textContent=t('sga.more',n)}})}catch(e){}}
  hookFn('sgApply',()=>sgApply,f=>{sgApply=f},'post',()=>{qedRows();qedSetHide()});
  /* the line under a settings group names its first rows: only the ones shown here */
  sgSub=function(g){const L_=[],R=new Set(QED_ROWS.map(k=>t(k)));sgCards(g).forEach(c=>c.querySelectorAll('.field label').forEach(l=>{const f=l.closest('.field'),s=(l.querySelector('.qedeng')?l.firstChild:l).textContent.trim();
    if(s&&L_.length<3&&!L_.includes(s)&&!qedHid(f,l,R))L_.push(s)}));return L_.join(LANG==='ar'?'، ':', ')};
  /* the Quran settings window: no Today card, no wird task, no al-Mulk / al-Kahf task, no al-Mulk / al-Kahf reminder, no calendar appointment, no PC tray */
  try{for(let i=Q8OPT.length-1;i>=0;i--)if(Q8OPT[i].h==='q8h.hT')Q8OPT.splice(i,1)}catch(e){}
  try{QRM.kinds=['read','hifz']}catch(e){}
  const QED_QOFF=/\[data-qrm="(mulk|kahf|tsm)"\]|\[data-qrmx="(tray|bar)"\]|\[data-qwe="task"\]|data-qwek="kahf"|#mulkT|mlk/;
  {const _i=qsaIndex;qsaIndex=function(){return _i.apply(this,arguments).filter(x=>!QED_QOFF.test(String(x&&x[2]))&&!['qwe.task','qwe.kahf','mlk.l','qrm.n.mulk','qrm.n.kahf','qrm.n.tsm'].includes(x&&x[1]))}}
  {const _q=qrmSecHTML;qrmSecHTML=function(){const h=_q.apply(this,arguments);return h+(QRM.kinds.some(k=>qrmOn(k)&&qrmR(k).mode!=='tm'&&!qrmR(k).learn)?`<div class="field qrmc on" data-qrm="qedloc"><div class="qrmh"><label>${uicSvg('pin','')} ${esc(t('qed.loc'))}</label><button type="button" class="btn sm" id="qedLoc">${esc(t('qed.locB'))}</button></div><p class="qrmln muted">${esc(locLabel())}</p></div>`:'')}}
  hookFn('qrmWire',()=>qrmWire,f=>{qrmWire=f},'post',()=>{const b=$('#qedLoc');if(b)b.onclick=()=>openSetup()});
  hookFn('closeSetup',()=>closeSetup,f=>{closeSetup=f},'post',()=>{try{androidSchedule()}catch(e){}if($('#infoModal.on .qpdset'))qpdSetOpen('rem')});
  /* no list of mosques: a reminder needs the city only */
  suMosques=function(){if(!SU.cc&&SU.gcc)SU.cc=SU.gcc;SU.method=SU.mUser||CC_METHOD[SU.cc]||'mwl';return suPickCalc()};
  /* the tafsir sheet, the ayah menu and the notes have no board to send to; the tadabbur note is in the ayah menu already */
  try{const i=R36_MORE.findIndex(m=>m[0]==='tfsBoard');if(i>=0)R36_MORE.splice(i,1)}catch(e){}
  /* the Quran page's tips: the third one sends you to the library, which is not here */
  try{PG_TIPS.quran=PG_TIPS.quran.filter(k=>k!=='pg.q3')}catch(e){}
  /* «copy a Thabat link» makes a thabat:// address, which opens Thabat, not this app */
  try{thQBtn=qedNo;const b=$('#qlnkBtn');if(b)b.remove()}catch(e){}
  /* one-key shortcuts: T started the timer, A a task, I the inbox… Only the Quran, the search and this list stay */
  for(let i=KEYS.length-1;i>=0;i--)if(!['nav.quran','cmd.ph','ks.t'].includes(KEYS[i][1]))KEYS.splice(i,1);
  nvbKeys=function(){openInfo(uicSvg('keyboard','')+' '+esc(t('dyk.keysT')),`<div class="nvbkeys">${[['Ctrl+K','dyk.kK'],['Ctrl + / − / 0','dyk.kZ'],['?','ks.t'],['Esc','d.close']].map(([a,b])=>`<div><kbd>${a}</kbd><span>${esc(t(b))}</span></div>`).join('')}</div>`)};
  /* «did you know» in the palette: only the hints about what is here */
  try{for(let i=DYK.length-1;i>=0;i--)if(!['keys','look','undo','sto'].includes(DYK[i].k))DYK.splice(i,1)}catch(e){}
  /* the command palette (Ctrl+K): only the Quran's own commands, settings and the look */
  const QED_CMD=/قرآن|القرآن|مصحف|مصاحف|حفظ|محفوظ|ختم|ورد|تلاو|تفسير|سور|آي|تسميع|مراجعة|الإعدادات|المظهر|الفاتح|الداكن|الألوان|الخطوط|اختصارات|quran|qur'an|mushaf|hifz|memor|khatm|wird|tafsir|surah|sura|ayah|recit|review|settings|theme|dark|light|colou?r|font|shortcut|kuran|hatim|ayet|ayar|tema/i,
    QED_CMDX=/أسبوع|الربع|البطاقات|الجدار|الأفكار|قارن|رمضان|حصاد|سنتي|سنة|صيام|نوافل|روابط|الروابط|وسوم|الوسوم|مقال|صوتيات|مهمة|مهام|مؤقّت|week|quarter|flashcard|wall|inbox|journal|ramadan|harvest|fast|task|timer|links?\b|tags?\b|article|my year/i;
  {const _cc=cmdCommands;cmdCommands=function(...a){const L=_cc.apply(this,a);try{const X=new Set(['ar.t','nlp.areas','shr.t','jrn.t','k14.mvT','thl.b'].map(k=>t(k)));return L.filter(c=>{if(X.has(c.label))return false;const s=(c.label||'')+' '+(c.kw||'');return QED_CMD.test(s)&&!QED_CMDX.test(s)}).concat([{icon:'',label:t('qed.in'),kw:'import thabat نقل استيراد',run:qedInOpen},{icon:'',label:t('qed.upd'),kw:'update version تحديث إصدار',run:()=>qedUpd(true)}])}catch(e){return L}}}

  /* ---------- 3. no reminder but the Quran's own ---------- */
  /* Thabat's checks never run here: the repeating ones are stopped at build time (edition/timers.txt); these are the same functions called from
     elsewhere (the one-second loop, page openings, single delayed calls). Only the wird and hifz reminders and a finished khatma are left. */
  try{checkPrayers=qedNo}catch(e){}try{checkAdhRem=qedNo}catch(e){}try{ensureMulk=qedNo}catch(e){}try{ensureKahf=qedNo}catch(e){}try{ensureLod=qedNo}catch(e){}try{qweEnsureTask=qedNo}catch(e){}
  try{plCheckAsk=qedNo}catch(e){}try{prayLaterAsk=qedNo}catch(e){}try{badgesCheck=qedNo}catch(e){}try{pnPush=qedNo}catch(e){}try{wlkTick=qedNo}catch(e){}
  try{contPush=qedNo}catch(e){}try{cdnPush=qedNo}catch(e){}try{calwPush=qedNo}catch(e){}try{an8PtkPush=qedNo}catch(e){}try{wxPush=qedNo}catch(e){}try{widgetPush=qedNo}catch(e){}
  try{icsSync=qedNoP}catch(e){}try{audSync=qedNoP}catch(e){}try{ytuRun=qedNoP}catch(e){}try{obsTick=qedNoP}catch(e){}try{fgPoll=qedNoP}catch(e){}try{autoTake=qedNoP}catch(e){}
  try{tglPush=qedNoP}catch(e){}try{fdvTrayPush=qedNoP}catch(e){}try{fdvBarTake=qedNoP}catch(e){}try{barPush=qedNoP}catch(e){}try{pcnPush=qedNoP}catch(e){}try{pcnAlive=qedNoP}catch(e){}try{pyhProbe=async()=>false}catch(e){}
  try{tmrDue=()=>false}catch(e){}try{admAt=()=>null}catch(e){}
  try{timerAct=qedNo}catch(e){}try{deepStart=qedNo}catch(e){}try{startBreak=qedNo}catch(e){}
  {const _al=alertUser;alertUser=function(title,body,icon,...a){if(icon!==ICON_BOOK)return;const b=$('#mOk');if(b)b.onclick=()=>$('#modal').classList.remove('on');return _al.call(this,title,body,icon,...a)}}
  hookFn('extraSched',()=>extraSched,f=>{extraSched=f},'post',function(out){if(!Array.isArray(out))return;for(let i=out.length-1;i>=0;i--){const x=out[i];if(!x||x.open!=='quran')out.splice(i,1)}});
  /* «no reminder while the mushaf is open»: here the mushaf is the only page, so it counted as open all day and no reminder ever came.
     It counts as open when it was touched in the last ten minutes. */
  let qedAct=Date.now();['pointerdown','keydown','wheel','touchmove'].forEach(e=>addEventListener(e,()=>{qedAct=Date.now()},{passive:true,capture:true}));
  {const _mo=qrmMushafOpen;qrmMushafOpen=function(){return _mo()&&Date.now()-qedAct<6e5}}
  /* a fresh install: no Thabat welcome (it is about the day between the prayers), no location question, no page tour; the reminders wait until they are turned on */
  function qedFirst(){try{S.welcomed=1;S.setupDone=1;S.tourDone=1;S.gestSeen=1;if(S.qed&&S.qed.init)return;const fresh=!S.quran.page&&!(S.quran.memorized||[]).length&&!Object.values(S.days).some(d=>d&&qedFull(d.quran));S.qed={init:Date.now()};
    if(fresh)['read','hifz'].forEach(k=>{const R=qrmR(k);if(!R.mode&&!R.learn)R.on=false});save()}catch(e){}}
  {const _os=openSetup;openSetup=function(first,...a){if(first)return;return _os.call(this,first,...a)}}

  /* ---------- 4. only Quran data ---------- */
  /* Until 3.235 this edition shared Thabat's sync, so a linked device also holds tasks, adhkar, prayers, boards and all notes. They are Thabat's:
     here they only take room. Once, after a copy of everything (IndexedDB «qedBefore»), what is not the Quran's leaves; Thabat's own data is another
     storage and another sync file and is never touched. The same filter runs after a restore, so an old backup brings back the Quran only. */
  const QED_KEYS=new Set(['settings','days','quran','timer','boards','activeBoard','adhkar','notified','lastDay','migr','notes','themes','tfsFs','qfsT','gkhatma','lnkMeta','tagCol','syConf','trash',
    'qed','welcomed','setupDone','tourDone','gestSeen','installedAt','perfOpen','badgesInit','pageTips','tipsSeen','tipCur','tipLast','updAt','wkBk','dietAt','_savedAt','_slim','_demo']);
  const qedIsQ=n=>!!(n&&(n.ay||(Array.isArray(n.qp)&&n.qp.length)||/\{\{ayah:\d+:\d+\}\}/.test(n.body||'')));
  const qedCat=c=>/^(quran|q-)/.test(String(c||''));
  const qedFull=v=>v!=null&&v!==false&&v!==0&&v!==''&&(Array.isArray(v)?v.length>0:typeof v==='object'?Object.values(v).some(qedFull):true);
  function qedDay(d){if(!d||typeof d!=='object')return null;const o={tasks:[],summary:'',sessions:(d.sessions||[]).filter(s=>s&&(qedCat(s.cat)||s.src==='mushaf')),media:[]};if(d.goal!==undefined)o.goal=d.goal;
    ['quran','tfk','tfsK'].forEach(k=>{if(d[k]!==undefined)o[k]=d[k]});return qedFull(o.sessions)||qedFull(o.quran)||qedFull(o.tfk)||qedFull(o.tfsK)?o:null}
  /* Thabat makes these by itself at every start (default habits, a tasbih…) */
  const QED_AUTO=new Set(['tasbih','habits','lib','plSince','v331aa','ach17init','evTypes','adhFocus']);
  /* would the filter take anything out that somebody wrote? */
  function qedExtra(){for(const k in S)if(!QED_KEYS.has(k)&&!QED_AUTO.has(k)&&qedFull(S[k]))return true;if((S.notes||[]).some(n=>!qedIsQ(n))||(S.trash||[]).length&&!Array.isArray(S.trash))return true;
    for(const k in S.days){const d=S.days[k];if(!d)continue;if((d.tasks||[]).length||(d.media||[]).length||(d.summary||'').trim()||(d.sessions||[]).some(s=>s&&!qedCat(s.cat)&&s.src!=='mushaf'))return true;
      for(const x in d)if(!['tasks','summary','sessions','media','goal','quran','tfk','tfsK','sums'].includes(x)&&qedFull(d[x]))return true}
    return(S.boards||[]).some(b=>(b.els||[]).length)||qedFull(S.adhkar)||S.timer.mode!=='idle'}
  function qedPrune(){for(const k in S)if(!QED_KEYS.has(k))delete S[k];S.notes=(S.notes||[]).filter(qedIsQ);
    const tk=todayKey();for(const k in S.days){const d=qedDay(S.days[k]);if(d)S.days[k]=d;else if(k===tk)S.days[k]={tasks:[],summary:'',sessions:[],media:[],goal:(S.days[k]||{}).goal};else delete S.days[k]}
    S.boards=structuredClone(DEF.boards);S.activeBoard=DEF.activeBoard;S.adhkar={};S.timer=structuredClone(DEF.timer);if(Array.isArray(S.trash))S.trash=S.trash.filter(x=>x&&qedIsQ(x.n||x.note||x.o||x));
    const W=S.quran.weTask;if(W&&W.on)W.on=false;['mulk','kahf'].forEach(k=>{const X=S.quran.rmx;if(X&&X[k])X[k].on=false})}
  let qedBusy=false;
  async function qedSplit(){if(qedBusy||S._slim||S._demo||!qedExtra())return;qedBusy=true;
    try{const had=await idbGet('qedBefore');if(!had){const js=JSON.stringify(S);await idbSet('qedBefore',{at:Date.now(),n:Object.keys(S.days).length,js});const b=await idbGet('qedBefore');if(!b||b.js!==js)return}
      qedPrune();save();flushSave();try{renderAll()}catch(e){}}catch(e){console.warn('qedSplit',e)}finally{qedBusy=false}}
  let qedST=0;const qedSplitSoon=ms=>{clearTimeout(qedST);qedST=setTimeout(qedSplit,ms)};
  hookFn('renderAll',()=>renderAll,f=>{renderAll=f},'post',()=>qedSplitSoon(900));
  qedSplitSoon(4500);
  /* the day file of the backup folder tells the Quran part of the day only */
  dayMarkdown=function(k){const d=S.days[k];if(!d)return'';const date=keyToDate(k);let s=`# ${L().days[date.getDay()]} ${hStr(date)}\n${gStr(date)}\n`;const q=d.quran;
    if(q){s+=`\n- ${t('d.qRead',q.read,S.quran.wird)} ${qWirdDone(q)?'✓':''}\n`;if(q.hifz)s+=`- ${t('d.qHifz')} ✓ ${q.hifzPages&&q.hifzPages.length?rangesStr(q.hifzPages):''} ${q.hifzNote||''}\n`;if(q.review)s+=`- ${t('d.qReview')} ✓ ${q.rv?rangesStr(q.rv):''}\n`}return s};

  /* ---------- 5. its own sync ---------- */
  /* the file is its own (build.py renames it, shim.js forgets Thabat's once); only Quran records go in or come out */
  const QED_SY=new Set(['settings','quran','notes','themes','gkhatma']);
  const qedRec=(k,v)=>k.startsWith('d:')?qedDay(v)||undefined:!QED_SY.has(k)?undefined:k==='notes'?(v||[]).filter(qedIsQ):v;
  {const _r=syRecs;syRecs=function(){if(typeof S.gkhatma==='object'&&!SY_SIMPLE.includes('gkhatma'))SY_SIMPLE.push('gkhatma');const R=_r.apply(this,arguments),o={};for(const k in R){const v=qedRec(k,R[k]);if(v!==undefined)o[k]=v}return o}}
  {const _s=sySetRec;sySetRec=function(k,v){if(v!==undefined){v=qedRec(k,v);if(v===undefined)return}else if(!k.startsWith('d:'))return;return _s.call(this,k,v)}}
  if(SY.token)try{syHash=syHashAll()}catch(e){}

  /* ---------- 6. bringing the Quran data over from Thabat ---------- */
  function qedCount(d){const Q=d.quran||{},n={page:+Q.page||0,mem:(Q.memorized||[]).length,kh:(Q.khatmas||[]).length,mk:0,nt:(d.notes||[]).length,day:Object.keys(d.days||{}).length};try{n.mk=q8jCount(Q)}catch(e){}return n}
  /* what of a Thabat backup is the Quran's */
  function qedTake(d){const o={quran:d.quran&&typeof d.quran==='object'?JSON.parse(JSON.stringify(d.quran)):{},notes:(Array.isArray(d.notes)?d.notes:[]).filter(qedIsQ),days:{}};
    for(const k in d.days||{}){if(!/^\d{4}-\d\d-\d\d$/.test(k))continue;const x=qedDay(d.days[k]);if(x)o.days[k]=x}['tfsFs','gkhatma'].forEach(k=>{if(d[k]!==undefined)o[k]=d[k]});
    delete o.quran.weTask;if(o.quran.rmx){delete o.quran.rmx.mulk;delete o.quran.rmx.kahf}return o}
  /* lists are joined; where both say something different, what comes in wins, and the newer text of a note */
  function qedMerge(o){const Q=S.quran,keep={view:Q.view,pv:Q.pv,dl:Q.dl};S.quran=Object.assign(merge3(undefined,JSON.parse(JSON.stringify(Q)),o.quran,true),keep);
    for(const k in o.days){const a=S.days[k],b=o.days[k];if(!a){S.days[k]=b;continue}
      const ses=[...(a.sessions||[])];b.sessions.forEach(x=>{if(!ses.some(y=>y.id===x.id||y.start===x.start&&y.end===x.end))ses.push(x)});a.sessions=ses.sort((x,y)=>x.start-y.start);
      if(b.quran)a.quran=a.quran?Object.assign(merge3(undefined,a.quran,b.quran,true),{read:Math.max(+a.quran.read||0,+b.quran.read||0)}):b.quran;['tfk','tfsK'].forEach(f=>{if(b[f]!==undefined)a[f]=a[f]===undefined?b[f]:merge3(undefined,a[f],b[f],true)})}
    const M=new Map((S.notes||[]).map(n=>[n.id,n]));o.notes.forEach(n=>{const m=M.get(n.id);if(!m||(+n.updated||0)>(+m.updated||0))M.set(n.id,n)});S.notes=[...M.values()];
    ['tfsFs','gkhatma'].forEach(k=>{if(S[k]===undefined&&o[k]!==undefined)S[k]=o[k]});try{q8jCheck()}catch(e){}}
  function qedPreview(d,from){const o=qedTake(d),n=qedCount(o),any=n.page||n.mem||n.kh||n.mk||n.nt||n.day;
    const L_=[['page','qed.cPage'],['mem','qed.cMem'],['kh','qed.cKh'],['mk','qed.cMk'],['nt','qed.cNt'],['day','qed.cDay']].filter(x=>n[x[0]]).map(x=>`<span class="chip">${esc(t(x[1],n[x[0]]))}</span>`).join('');
    openInfo(uicSvg('download','')+' '+esc(t('qed.in')),any?`<p class="muted" dir="auto">${esc(from||'')}</p><div class="q8jcnt">${L_}</div><p class="muted">${esc(t('qed.inW').split('. ').slice(1).join('. '))}</p><div class="q8jrow"><button class="btn pri" id="qedGo">${esc(t('qed.inGo'))}</button></div>`:`<div class="empty">${esc(t('qed.inNo'))}</div>`);
    const g=$('#qedGo');if(g)g.onclick=async()=>{g.disabled=true;try{await autoBackup(true);qedMerge(o);save();flushSave();renderAll();$('#infoModal').classList.remove('on');showView('quran');toast(t('qed.inOk'))}catch(e){console.error(e);toast(t('toast.saveFail'))}}}
  /* read only: the file Thabat syncs to, in the same GitHub account */
  async function qedFromGist(){if(!SY.token){toast(t('qed.inTok'));return}toast(t('qed.inWait'));
    try{let id=null;for(let pg=1;pg<=5&&!id;pg++){const L_=await ghFetch('/gists?per_page=100&page='+pg);const g=L_.find(x=>x.description==='Thabat sync — ثبات'&&x.files&&x.files['thabat-core.json']);if(g)id=g.id;if(L_.length<100)break}
      if(!id){toast(t('qed.inNoG'));return}const R=syUnfiles((await syReadGist(id)).F).R,d={quran:R.quran,notes:R.notes,days:{},gkhatma:R.gkhatma};for(const k in R)if(k.startsWith('d:'))d.days[k.slice(2)]=R[k];qedPreview(d,t('qed.inG'))}
    catch(e){toast(e.message==='auth'?t('sync.errAuth'):t('sync.errNet'))}}
  function qedFromFile(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;let d=null;try{d=JSON.parse(await f.text())}catch(e){}
      if(d&&d.type==='thabat-quran'){q8jImportDoc(d,f.name);return}if(!d||!d.days&&!d.quran){toast(t('toast.badFile'));return}qedPreview(d,f.name)};i.click()}
  function qedInOpen(){openInfo(uicSvg('download','')+' '+esc(t('qed.in')),`<p class="muted">${esc(t('qed.inW'))}</p><div class="q8jrow"><button class="btn pri" id="qedF">${uicSvg('folderOpen','')} ${esc(t('qed.inF'))}</button><button class="btn" id="qedG">${uicSvg('repeat','')} ${esc(t('qed.inG'))}</button></div>`);
    $('#qedF').onclick=qedFromFile;$('#qedG').onclick=qedFromGist}
  /* «import» with a backup of the whole Thabat: its Quran data is added, nothing here is replaced by it */
  try{const inp=$('#importIn'),_ch=inp.onchange;inp.onchange=async function(e){const f=e.target.files&&e.target.files[0];if(!f)return;let d=null;try{d=JSON.parse(await f.text())}catch(x){}
    if(d&&d.days&&!d.qed){try{e.target.value=''}catch(x){}qedPreview(d,f.name);return}return _ch.call(this,{target:{files:[f],value:''}})}}catch(e){}

  /* ---------- 7. its own version and updates ---------- */
  /* Thabat opens its own «what's new» 2.5 s after an update, over the page's first hints: here it waits until nothing else is open, once per version */
  const qedT0=performance.now();let qedWn=false;
  openWhatsNew=function(){if(!qedWn&&performance.now()-qedT0<5000)return;qedWn=true;openInfo('🎉 '+esc(t('chg.t',QED_VER)),t('qed.new'))};
  {const had=qedLs('thabat.qedver');if(had!==QED_VER&&!FIRST_RUN){let n=0;const go=()=>{if($('.modal.on,.sheet.on,#wntOv')||document.hidden){if(++n<60)setTimeout(go,4000);return}qedLs('thabat.qedver',QED_VER);qedWn=true;openWhatsNew()};setTimeout(go,2600)}else qedLs('thabat.qedver',QED_VER)}
  const qedUpRead=()=>{try{const u=JSON.parse(qedLs('thabat.qedupd')||'{}')||{};if(u.ver&&!verGt(u.ver,QED_VER)){delete u.ver;delete u.url}return u}catch(e){return{}}};
  let qedUpBusy=false;
  async function qedUpd(force){const u=qedUpRead();if(qedUpBusy||!force&&u.at&&Date.now()-u.at<864e5){qedUpPaint();return}qedUpBusy=true;
    try{const r=await fetch('https://api.github.com/repos/'+QED_REPO+'/releases/latest',{cache:'no-store',headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw new Error('http '+r.status);const j=await r.json(),ver=String(j.tag_name||'').replace(/^v/,'');
      const want=ANDROID?'Thabat-Quran.apk':LINUX?'Thabat-Quran-Linux.zip':MAC?'Thabat-Quran-Mac.zip':'Thabat-Quran-Windows.zip',a=(j.assets||[]).find(x=>x.name===want),o={at:Date.now(),told:u.told},own='https://github.com/'+QED_REPO+'/';
      const safe=x=>typeof x==='string'&&x.startsWith(own)?x:own+'releases/latest';
      if(/^\d+(\.\d+){1,3}$/.test(ver)&&verGt(ver,QED_VER)){o.ver=ver;o.url=safe(a&&a.browser_download_url);o.page=safe(j.html_url);if(force||o.told!==ver){o.told=ver;toastAct(t('upd.avail',ver),t('upd.get'),()=>openExt(o.url),20000)}}
      else if(force)toast(t('upd.latest',QED_VER));qedLs('thabat.qedupd',JSON.stringify(o))}
    catch(e){if(force)toast(t('upd.fail'))}finally{qedUpBusy=false;qedUpPaint()}}
  updCheck=qedUpd;try{updPaint=qedNo}catch(e){}
  setTimeout(()=>qedUpd(),15000);
  function qedUpPaint(){const u=qedUpRead(),b=$('#qedSet');if(b)b.classList.toggle('qedup',!!u.ver&&b.dataset.to==='set');const r=$('#qedUpRow');if(!r)return;
    r.innerHTML=`<div><label>${esc(t('qed.upd'))}</label><small>${esc(u.ver?t('qed.updN',u.ver,QED_VER):t('qed.updS'))}</small></div><div class="row">${u.ver?`<button class="btn sm ghost" id="qedUpN">${esc(t('qed.updNews'))}</button><button class="btn sm pri" id="qedUpG">${uicSvg('download','')} ${esc(t('qed.updGet',u.ver))}</button>`:`<button class="btn sm" id="qedUpC">${esc(t('upd.check'))}</button>`}</div>`;
    const c=$('#qedUpC'),g=$('#qedUpG'),n=$('#qedUpN');if(c)c.onclick=()=>qedUpd(true);if(g)g.onclick=()=>openExt(u.url);if(n)n.onclick=()=>openExt(u.page)}
  /* the edition's own rows: version and updates (About), bringing data over and the copy from before the split (Backup) */
  let qedOld=null;
  function qedRows(){try{const v=$('#aboutV');if(v){v.innerHTML=`${esc(qedName())} ${esc(QED_VER)}<small class="qedeng">${esc(t('qed.engine',APP_VER))}</small>`;const f=v.closest('.field');if(!$('#qedUpRow'))f.insertAdjacentHTML('afterend','<div class="field" id="qedUpRow"></div>');qedUpPaint()}
      const im=$('#exportBtn'),bf=im&&im.closest('.field');if(bf&&!$('#qedInRow'))bf.insertAdjacentHTML('afterend','<div class="field" id="qedInRow"></div><div class="field" id="qedOldRow" hidden></div>');
      const r=$('#qedInRow');if(r){r.innerHTML=`<div><label>${esc(t('qed.in'))}</label><small>${esc(t('qed.inS'))}</small></div><button class="btn sm" id="qedInB">${esc(t('qed.inB'))}</button>`;$('#qedInB').onclick=qedInOpen}
      const o=$('#qedOldRow');if(o)idbGet('qedBefore').then(b=>{qedOld=b;o.hidden=!(b&&b.js);if(o.hidden)return;
        o.innerHTML=`<div><label>${esc(t('qed.old'))}</label><small>${esc(t('qed.oldS'))} ${esc(gStr(new Date(b.at)))} · ${esc((b.js.length/1048576).toFixed(1))} MB</small></div><div class="row"><button class="btn sm" id="qedOldB">${esc(t('qed.oldB'))}</button><button class="btn sm ghost danger" id="qedOldD">${esc(t('qed.oldD'))}</button></div>`;
        $('#qedOldB').onclick=()=>saveBytes('thabat-before-split-'+dKey(new Date(b.at))+'.json','application/json',b.js);$('#qedOldD').onclick=async()=>{if(!confirm(t('qed.oldQ')))return;await idbSet('qedBefore',null);o.hidden=true}}).catch(()=>{})}catch(e){console.error(e)}}
  hookFn('renderSettings',()=>renderSettings,f=>{renderSettings=f},'post',()=>{qedRows();qedSetHide()});

  /* ---------- 8. the look ---------- */
  function qedBrand(){try{document.documentElement.classList.add('qed');document.title=qedName();const lg=$('#logo');if(lg){lg.textContent=qedName();lg.dataset.t=qedName()}}catch(e){}}
  hookFn('applyI18n',()=>applyI18n,f=>{applyI18n=f},'post',qedBrand);
  /* the settings button (top corner): a gear on the Quran page, a book in settings to go back; a dot on the gear = an update is ready */
  const QED_IC={set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    quran:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>'};
  function qedSetBtn(){try{let b=$('#qedSet');if(!b){b=document.createElement('button');b.id='qedSet';b.type='button';b.onclick=()=>showView(curView()==='set'?'quran':'set');document.body.append(b)}
    const to=curView()==='set'?'quran':'set',k=to==='set'?'nav.set':'nav.quran';if(b.dataset.to!==to){b.dataset.to=to;b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${QED_IC[to]}</svg>`}
    b.title=t(k);b.setAttribute('aria-label',t(k));qedUpPaint()}catch(e){}}
  {const _sv2=showView;showView=function(...a){const r=_sv2.apply(this,a);qedSetBtn();return r}}
  hookFn('applyI18n',()=>applyI18n,f=>{applyI18n=f},'post',()=>{const b=$('#qedSet');if(b)b.dataset.to='';qedSetBtn()});
  qedFirst();qedBrand();qedSetBtn();
  if(!QED_VIEWS.includes(curView()))showView('quran');
  setTimeout(()=>{qedBrand();if(!QED_VIEWS.includes(curView()))showView('quran')},800);
}
