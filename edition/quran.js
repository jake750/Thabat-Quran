
/* ============ Thabat Quran edition: only the Quran, settings and the look ============ */
{
  const QED_VIEWS=['quran','set'];
  /* the app's name: «ثبات · قرآن» / «Thabat Quran» (window title, splash, side logo) */
  const QED_NAME={ar:'ثبات · قرآن',en:'Thabat Quran',tr:'Thabat Kur’an'};
  const qedName=()=>QED_NAME[LANG]||QED_NAME.en;
  {const _t=t;t=function(k,...a){return k==='app'?qedName():_t(k,...a)}}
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
    'ws.l','k14.hrL','auto.tray','auto.t','set.tn','set.dnd','pcn.s','shr.t','upd2.t','upd.t','srv.upd','vers.t','jrn.t','demo.t','cd13.more','su6.t','k14.mvT','obs2.t','imp.t','set.ytKey','bk.wk','and.s'];
  function qedSetHide(){try{const K=qedCards(),R=new Set(QED_ROWS.map(k=>t(k)));setCards().forEach(c=>{c.classList.toggle('qedoff',!K.has(sgKey(c)));
    c.querySelectorAll('.field').forEach(f=>{const l=f.querySelector('label');if(l)f.classList.toggle('qedoff',R.has(l.textContent.trim()))})})}catch(e){}}
  hookFn('sgApply',()=>sgApply,f=>{sgApply=f},'post',qedSetHide);
  /* the Quran page's tips: the third one sends you to the library, which is not here */
  try{PG_TIPS.quran=PG_TIPS.quran.filter(k=>k!=='pg.q3')}catch(e){}
  /* a fresh install: no Thabat welcome (it is about the day between the prayers), no prayer-location setup, no page tour,
     no prayer alerts (stopped below, not in the settings; the Quran reminders still use the prayer times) */
  function qedFirst(){try{S.welcomed=1;S.setupDone=1;S.tourDone=1;S.gestSeen=1;if(S.qed&&S.qed.init)return;S.qed={init:Date.now()};save()}catch(e){}}
  /* Thabat's reminders (adhkar, logging a prayer, tomorrow's plan, the night review, al-Mulk as a task…): about ten a day reached this edition,
     each opening a page it does not have. Only the Quran's own reminders are left (they all use ICON_BOOK, and on Android open:'quran').
     The switches live here and in shim.js, never in S.settings: a device that syncs with Thabat would turn them off there too. */
  const qedNo=()=>{};
  try{checkPrayers=qedNo}catch(e){}try{checkAdhRem=qedNo}catch(e){}try{ensureMulk=qedNo}catch(e){}try{ensureKahf=qedNo}catch(e){}try{ensureLod=qedNo}catch(e){}
  try{plCheckAsk=qedNo}catch(e){}try{prayLaterAsk=qedNo}catch(e){}try{badgesCheck=qedNo}catch(e){}try{pnPush=qedNo}catch(e){}try{wlkTick=qedNo}catch(e){}
  try{tmrDue=()=>false}catch(e){}try{admAt=()=>null}catch(e){}
  {const _al=alertUser;alertUser=function(title,body,icon,...a){if(icon!==ICON_BOOK)return;const b=$('#mOk');if(b)b.onclick=()=>$('#modal').classList.remove('on');return _al.call(this,title,body,icon,...a)}}
  hookFn('extraSched',()=>extraSched,f=>{extraSched=f},'post',function(out){if(!Array.isArray(out))return;for(let i=out.length-1;i>=0;i--){const x=out[i];if(!x||x.open!=='quran')out.splice(i,1)}});
  /* «no reminder while the mushaf is open»: here the mushaf is the only page, so it counted as open all day and no reminder ever came.
     It counts as open when it was touched in the last ten minutes. */
  let qedAct=Date.now();['pointerdown','keydown','wheel','touchmove'].forEach(e=>addEventListener(e,()=>{qedAct=Date.now()},{passive:true,capture:true}));
  {const _mo=qrmMushafOpen;qrmMushafOpen=function(){return _mo()&&Date.now()-qedAct<6e5}}
  /* the line under a settings group names its first rows: only the ones shown here */
  sgSub=function(g){const L_=[],R=new Set(QED_ROWS.map(k=>t(k)));sgCards(g).forEach(c=>c.querySelectorAll('.field label').forEach(l=>{const s=l.textContent.trim();if(s&&L_.length<3&&!L_.includes(s)&&!R.has(s))L_.push(s)}));return L_.join(LANG==='ar'?'، ':', ')};
  /* the command palette (Ctrl+K): only the Quran's own commands, settings and the look */
  const QED_CMD=/قرآن|القرآن|مصحف|مصاحف|حفظ|محفوظ|ختم|ورد|تلاو|تفسير|سور|آي|تسميع|مراجعة|الإعدادات|المظهر|الفاتح|الداكن|الألوان|الخطوط|اختصارات|quran|qur'an|mushaf|hifz|memor|khatm|wird|tafsir|surah|sura|ayah|recit|review|settings|theme|dark|light|colou?r|font|shortcut|kuran|hatim|ayet|ayar|tema/i,
    QED_CMDX=/أسبوع|الربع|البطاقات|الجدار|الأفكار|قارن|رمضان|حصاد|سنتي|روابط|الروابط|وسوم|الوسوم|مقال|صوتيات|week|quarter|flashcard|wall|inbox|journal|ramadan|harvest|links?\b|tags?\b|article|my year/i;
  {const _cc=cmdCommands;cmdCommands=function(...a){const L=_cc.apply(this,a);try{return L.filter(c=>{const s=(c.label||'')+' '+(c.kw||'');return QED_CMD.test(s)&&!QED_CMDX.test(s)})}catch(e){return L}}}
  function qedBrand(){try{document.documentElement.classList.add('qed');document.title=qedName();const lg=$('#logo');if(lg){lg.textContent=qedName();lg.dataset.t=qedName()}}catch(e){}}
  hookFn('applyI18n',()=>applyI18n,f=>{applyI18n=f},'post',qedBrand);
  /* the settings button (top corner): a gear on the Quran page, a book in settings to go back */
  const QED_IC={set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    quran:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>'};
  function qedSetBtn(){try{let b=$('#qedSet');if(!b){b=document.createElement('button');b.id='qedSet';b.type='button';b.onclick=()=>showView(curView()==='set'?'quran':'set');document.body.append(b)}
    const to=curView()==='set'?'quran':'set',k=to==='set'?'nav.set':'nav.quran';if(b.dataset.to!==to){b.dataset.to=to;b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${QED_IC[to]}</svg>`}
    b.title=t(k);b.setAttribute('aria-label',t(k))}catch(e){}}
  {const _sv2=showView;showView=function(...a){const r=_sv2.apply(this,a);qedSetBtn();return r}}
  hookFn('applyI18n',()=>applyI18n,f=>{applyI18n=f},'post',()=>{const b=$('#qedSet');if(b)b.dataset.to='';qedSetBtn()});
  /* Thabat schedules its first-run location window (prayer times) before this code runs: the edition skips it; «change location» in settings still opens it */
  {const _os=openSetup;openSetup=function(first,...a){if(first)return;return _os.call(this,first,...a)}}
  qedFirst();qedBrand();qedSetBtn();
  if(!QED_VIEWS.includes(curView()))showView('quran');
  setTimeout(()=>{qedBrand();if(!QED_VIEWS.includes(curView()))showView('quran')},800);
}
