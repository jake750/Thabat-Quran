/* Thabat Quran edition: runs before anything else in the page.
   1. Its own storage. Pages opened from file:// in the same Chrome profile share one localStorage and one IndexedDB,
      so every key this edition writes gets the prefix «thq:» (the IndexedDB is renamed at build time: thabat-quran).
      Thabat's own data is never read or written from here.
   2. No PC helper (47813) or library (47815): those belong to Thabat; a backup from here written through the helper
      would land beside Thabat's backups. Every request to them fails as if the helper were not running. */
(function(){
  var P='thq:';
  try{
    var L=window.localStorage;
    var own=function(){var o=[];for(var i=0;i<L.length;i++){var k=L.key(i);if(k&&k.indexOf(P)===0)o.push(k.slice(P.length))}return o};
    var W={
      getItem:function(k){return L.getItem(P+k)},
      setItem:function(k,v){L.setItem(P+k,v)},
      removeItem:function(k){L.removeItem(P+k)},
      clear:function(){own().forEach(function(k){L.removeItem(P+k)})},
      key:function(i){var o=own();return i>=0&&i<o.length?o[i]:null}
    };
    var X=new Proxy(W,{
      get:function(t,k){if(k==='length')return own().length;if(typeof k!=='string'||k in t)return t[k];var v=L.getItem(P+k);return v===null?undefined:v},
      set:function(t,k,v){if(typeof k==='string')L.setItem(P+k,String(v));return true},
      deleteProperty:function(t,k){if(typeof k==='string')L.removeItem(P+k);return true},
      has:function(t,k){return k in t||(typeof k==='string'&&L.getItem(P+k)!==null)},
      ownKeys:function(){return own()},
      getOwnPropertyDescriptor:function(t,k){var v=typeof k==='string'?L.getItem(P+k):null;return v===null?undefined:{value:v,enumerable:true,configurable:true,writable:true}}
    });
    Object.defineProperty(window,'localStorage',{configurable:true,get:function(){return X}});
  }catch(e){}
  var HELPER=/^(https?|wss?):\/\/(127\.0\.0\.1|localhost|\[::1\]):4781[35](\/|$)/i;
  /* Thabat's own update check and downloads: they would offer the full Thabat as an «update» (this edition checks its own releases) */
  var THREL=/^https:\/\/(api\.github\.com\/repos|github\.com)\/jake750\/Thabat\/releases/i;
  var bad=function(u){try{u=String(u&&u.url||u);return HELPER.test(u)||THREL.test(u)}catch(e){return false}};
  var f=window.fetch;
  window.fetch=function(u){return bad(u)?Promise.reject(new TypeError('Failed to fetch')):f.apply(this,arguments)};
  try{var xo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){if(bad(u))u='about:blank#thq-no-helper';return xo.apply(this,[m,u].concat([].slice.call(arguments,2)))}}catch(e){}
  try{var WS=window.WebSocket;if(WS){window.WebSocket=function(u,p){if(bad(u))throw new DOMException('blocked','SecurityError');return p===undefined?new WS(u):new WS(u,p)};window.WebSocket.prototype=WS.prototype;['CONNECTING','OPEN','CLOSING','CLOSED'].forEach(function(k){window.WebSocket[k]=WS[k]})}}catch(e){}
  try{var ES=window.EventSource;if(ES){window.EventSource=function(u,o){if(bad(u))throw new DOMException('blocked','SecurityError');return new ES(u,o)};window.EventSource.prototype=ES.prototype}}catch(e){}
  /* 3. Thabat's reminders (prayers, adhkar, tasks, events, fasting, timer…) never start here: build.py turned every repeating timer that is
        not marked «+» in edition/timers.txt into thqOff(…); the same functions called once by setTimeout are refused by name. */
  window.thqOff=function(){return 0};
  var THCHK=/^(/*THQ_NAMES*/)$/;
  var st=window.setTimeout;window.setTimeout=function(f){return typeof f==='function'&&THCHK.test(f.name)?0:st.apply(window,arguments)};
  /* 4. Its own sync (4.0.0). Until 3.235 this edition shared Thabat's sync file; now it has a file of its own in the same GitHub account.
        Once, before anything syncs: forget which file was used and what was in it, keep only the account's key. Thabat's file is left as it is. */
  try{var sy=JSON.parse(localStorage.getItem('thabat.sync')||'null');
    if(localStorage.getItem('thabat.syown')!=='1'){if(sy){var ns={};if(sy.token){ns.token=sy.token;if(sy.user)ns.user=sy.user}localStorage.setItem('thabat.sync',JSON.stringify(ns));localStorage.removeItem('thabat.sync.base')}localStorage.setItem('thabat.syown','1')}}catch(e){}
  window.THABAT_QVER='/*THQ_VER*/';
  window.THABAT_EDITION='quran';
  document.documentElement.classList.add('qed');
})();
