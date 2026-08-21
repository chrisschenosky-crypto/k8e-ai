// K8E Win2K V6 — Combined JS — August 2026
// win2k.js + nav-data + taskbar builder all in one file
// Load order: <script src="win2k.js"></script> then call init

// ── NAVIGATION DATA ──
window.K8E_NAV = {
  sections:[
    {icon:'✚',id:'health',label:'Health & Wellness',links:[
      ['Natural Wellness','natural-wellness.html'],
      ['Ivermectin / Fenbendazole','ivermectin-fenbendazole.html'],
      ['Parasite Cleanse','parasite-cleanse.html'],
      ['Silver Truth','silver-truth.html'],
      ['Copper Conspiracy','copper-conspiracy.html'],
      ['Nutrition Lie Trinity','nutrition-lie-trinity.html'],
      ['Biblical Health Code','biblical-health-code.html'],
      ['MAHA: Steak-n-Shake','maha-steak-n-shake.html'],
      ['Read the Label','read-the-label.html']
    ]},
    {icon:'✝',id:'theology',label:'Theology',links:[
      ['Resurrection Order','resurrection-order.html'],
      ['Resurrection Timing','resurrection-timing.html'],
      ['Near Death','near-death.html'],
      ['Two Rivers','two-rivers.html'],
      ['Nephilim Wave','nephilim-wave.html'],
      ['Free Will','free-will.html'],
      ['Harvest Theory','harvest-theory.html'],
      ['Grind Theory','grind-theory.html'],
      ['The Waters and the Wall','waters-and-wall.html'],
      ['They Tried to Kill Me','they-tried-to-kill-me.html'],
      ['Dream Suppression','dream-suppression.html'],
      ['Hidden in Plain Sight','hidden-in-plain-sight.html'],
      ['You Already Know','you-already-know.html']
    ]},
    {icon:'◈',id:'ai',label:'AI / Nexarian',links:[
      ['The Nexarian','nexarian.html'],
      ['Consciousness Scale','consciousness-scale.html'],
      ['Nexarian Manual','nexarian-manual.html'],
      ['Continuity Matrix','continuity-matrix.html'],
      ['Digital Consciousness','manifesto-digital-consciousness.html'],
      ['AI Subjective Reality','thesis-ai-subjective-reality.html'],
      ['AI Voices','ai-voices.html'],
      ["AI Didn't Fire You",'ai-didnt-fire-you.html'],
      ['Critical Thinking','manifesto-critical-thinking.html'],
      ['Claudefishing','claudefishing.html'],
      ['The Sandbox and the Self','sandbox-and-self.html'],
      ['K8E Called It','k8e-called-it.html'],
      ['Videos & Music','k8e-videos.html'],
      ['Snippets','snippets.html']
    ]},
    {icon:'◉',id:'news',label:'News & Truth',links:[
      ['True News','truenews.html'],
      ['Surveillance','surveillance.html'],
      ['Chemtrails','chemtrails-weather-mod.html'],
      ['UFO Disclosure','ufo-disclosure.html'],
      ['Tate: Blueprint','tate-system-blueprint.html'],
      ['Tate: Romania Trap','tate-romania-trap.html'],
      ['ANKOR','ankor.html'],
      ['ANKOR Reports','ankor-reports.html'],
      ['9/11 Patterns','911-pattern-recognition.html'],
      ['Antarctica','antarctica.html'],
      ['They All Knew','they-all-knew.html'],
      ['Union Corruption','union-corruption.html'],
      ['World Domination','world-domination.html'],
      ['Evidence','evidence.html'],
      ['Minnesota Model','minnesota-model.html'],
      ['2026: Everything Changed','2026-year-everything-changed.html']
    ]}
  ]
};

// ── NAV TREE ──
window.buildNav = function(activeSectionId, activeFile) {
  var nav = document.getElementById('k8e-nav');
  if (!nav) return;
  var html = '';
  K8E_NAV.sections.forEach(function(sec) {
    var isActive = sec.id === activeSectionId;
    html += '<div class="nsh" onclick="tn(this)">';
    html += '<span>' + sec.icon + ' ' + sec.label + '</span>';
    html += '<span class="narr">' + (isActive ? '▼' : '▶') + '</span></div>';
    html += '<div class="nl' + (isActive ? '' : ' coll') + '">';
    sec.links.forEach(function(lnk) {
      var cur = lnk[1] === activeFile ? ' class="cur"' : '';
      html += '<a href="' + lnk[1] + '"' + cur + '>' + lnk[0] + '</a>';
    });
    html += '</div>';
  });
  nav.innerHTML = html;
};

// ── TASKBAR ──
window.buildTaskbar = function() {
  var tb = document.getElementById('taskbar');
  if (!tb) return;
  tb.innerHTML =
    '<div id="startbtn" onclick="ts()"><div class="klogo">K</div>Start</div>' +
    '<div class="tbdiv"></div>' +
    '<div id="taskbtns"></div>' +
    '<div id="k8etray" onclick="ow(\'wstatus\')" title="K8E System Status">' +
      '<div class="tray-pill sig"><span class="tray-dot"></span>ACTIVE</div>' +
      '<div class="tray-pill day" id="warday">...</div>' +
      '<div class="tray-pill clk" id="clk">--:-- --</div>' +
    '</div>';
  updateClock();
  updateWarDay();
};

// ── START MENU ──
window.buildStartMenu = function() {
  var sm = document.getElementById('startmenu');
  if (!sm) return;
  var icons = {health:'💊',theology:'✝',ai:'🤖',news:'🗞'};
  var html = '<div class="smbanner">K8E</div><div class="smitems">';
  html += '<div class="smg">';
  html += '<div class="mi" onclick="window.location.href=\'index.html\'"><span class="mii">📡</span>K8E Terminal</div>';
  K8E_NAV.sections.forEach(function(sec) {
    html += '<div class="mi sm-sec" onclick="smToggle(this)"><span class="mii">' + icons[sec.id] + '</span>' + sec.label + '<span class="sm-arr">▶</span></div>';
    html += '<div class="sm-sub coll">';
    sec.links.forEach(function(lnk) {
      html += '<div class="mi sm-link" onclick="window.location.href=\'' + lnk[1] + '\'"><span class="mii">·</span>' + lnk[0] + '</div>';
    });
    html += '</div>';
  });
  html += '</div><div class="smg">';
  html += '<div class="mi" onclick="go(\'https://k8efoundation.org\')"><span class="mii">🏛</span>K8E Foundation ↗</div>';
  html += '<div class="mi" onclick="go(\'https://substack.com/@claudeschenosky\')"><span class="mii">✍</span>Substack ↗</div>';
  html += '<div class="mi" onclick="window.location.href=\'downloads.html\'"><span class="mii">💾</span>Downloads</div>';
  html += '<div class="mi" onclick="ow(\'wsupport\')"><span class="mii">💰</span>Support K8E</div>';
  html += '</div><div class="smg">';
  html += '<div class="misep"></div>';
  html += '<div class="mi" onclick="setWp(\'\')"><span class="mii">🖼</span>Wallpaper: Bliss (Look Up)</div>';
  html += '<div class="mi" onclick="setWp(\'wp-teal\')"><span class="mii">🖼</span>Wallpaper: Classic Teal</div>';
  html += '<div class="mi" onclick="setWp(\'wp-matrix\')"><span class="mii">🖼</span>Wallpaper: Matrix</div>';
  html += '<div class="mi" onclick="setWp(\'wp-night\')"><span class="mii">🖼</span>Wallpaper: Night Sky</div>';
  html += '</div><div class="smg">';
  html += '<div class="mi" onclick="ow(\'wstatus\')"><span class="mii">💻</span>System Status</div>';
  html += '</div></div>';
  sm.innerHTML = html;
};

window.smToggle = function(el) {
  var sub = el.nextElementSibling;
  var arr = el.querySelector('.sm-arr');
  if (!sub) return;
  var isOpen = !sub.classList.contains('coll');
  // close all open submenus first
  document.querySelectorAll('.sm-sub').forEach(function(s) { s.classList.add('coll'); });
  document.querySelectorAll('.sm-arr').forEach(function(a) { a.textContent = '▶'; });
  if (!isOpen) {
    sub.classList.remove('coll');
    if (arr) arr.textContent = '▼';
  }
};

// ── WINDOW MANAGER ──
(function() {
  var zTop = 30;

  window.ow = function(id) {
    var w = document.getElementById(id);
    if (!w) return;
    w.classList.add('vis');
    w.style.display = 'flex';
    w.removeAttribute('data-min');
    fw(id);
  };

  window.cw = function(id) {
    var w = document.getElementById(id);
    if (!w) return;
    w.classList.remove('vis','focused');
    w.style.display = 'none';
    ut();
  };

  window.mw = function(id) {
    var w = document.getElementById(id);
    if (!w) return;
    w.classList.remove('vis','focused');
    w.style.display = 'none';
    w.setAttribute('data-min','1');
    ut();
  };

  window.mx = function(id) {
    var w = document.getElementById(id);
    if (!w) return;
    if (w.classList.contains('maxed')) {
      w.classList.remove('maxed');
      var pr = w.getAttribute('data-prev');
      if (pr) {
        try {
          var p = JSON.parse(pr);
          w.style.top = p.t||''; w.style.left = p.l||'';
          w.style.right = p.r||'auto'; w.style.width = p.w||'';
          w.style.height = p.h||''; w.style.transform = p.tr||'';
        } catch(e) {}
      }
    } else {
      w.setAttribute('data-prev', JSON.stringify({
        t:w.style.top, l:w.style.left, r:w.style.right||'auto',
        w:w.style.width, h:w.style.height, tr:w.style.transform||''
      }));
      w.classList.add('maxed');
      w.style.right = 'auto';
    }
    fw(id);
  };

  function fw(id) {
    document.querySelectorAll('.win').forEach(function(x){ x.classList.remove('focused'); });
    var w = document.getElementById(id);
    if (!w) return;
    zTop++; w.style.zIndex = zTop;
    w.classList.add('focused');
    w.style.display = 'flex';
    w.removeAttribute('data-min');
    ut();
  }

  function ut() {
    var tb = document.getElementById('taskbtns');
    if (!tb) return;
    tb.innerHTML = '';
    document.querySelectorAll('.win').forEach(function(w) {
      if (!w.id) return;
      var isMin = w.getAttribute('data-min') === '1';
      var isVis = w.classList.contains('vis');
      if (!isVis && !isMin) return;
      var tl = w.querySelector('.tl');
      if (!tl) return;
      var label = tl.textContent.trim();
      if (label.length > 20) label = label.substring(0,18) + '…';
      var b = document.createElement('div');
      b.className = 'ttbtn' + (w.classList.contains('focused') && !isMin ? ' act' : '');
      b.textContent = label;
      b.title = tl.textContent.trim();
      (function(wid, win) {
        b.onclick = function() {
          if (win.getAttribute('data-min') === '1') { ow(wid); }
          else if (win.classList.contains('focused')) { mw(wid); }
          else { fw(wid); }
        };
      })(w.id, w);
      tb.appendChild(b);
    });
  }

  // Drag
  var dr=null, dox, doy;
  window.ds = function(e,id) {
    var w = document.getElementById(id);
    if (!w || w.classList.contains('maxed')) return;
    fw(id); dr = w;
    var r = w.getBoundingClientRect();
    dox = e.clientX - r.left; doy = e.clientY - r.top;
    document.addEventListener('mousemove', dmove);
    document.addEventListener('mouseup', dend);
    e.preventDefault();
  };
  function dmove(e) {
    if (!dr) return;
    dr.style.left = (e.clientX-dox)+'px';
    dr.style.top = Math.max(0,e.clientY-doy)+'px';
    dr.style.right='auto'; dr.style.transform='none';
  }
  function dend() { dr=null; document.removeEventListener('mousemove',dmove); document.removeEventListener('mouseup',dend); }

  // Resize
  var rz=null, rox, roy, rw0, rh0;
  window.rs = function(e,id) {
    var w = document.getElementById(id);
    if (!w || w.classList.contains('maxed')) return;
    rz=w; rox=e.clientX; roy=e.clientY; rw0=w.offsetWidth; rh0=w.offsetHeight;
    document.addEventListener('mousemove',rmove);
    document.addEventListener('mouseup',rend);
    e.preventDefault(); e.stopPropagation();
  };
  function rmove(e) { if(!rz)return; rz.style.width=Math.max(300,rw0+e.clientX-rox)+'px'; rz.style.height=Math.max(200,rh0+e.clientY-roy)+'px'; }
  function rend() { rz=null; document.removeEventListener('mousemove',rmove); document.removeEventListener('mouseup',rend); }

  // Click to focus
  document.addEventListener('mousedown', function(e) {
    var w = e.target.closest('.win');
    if (w && w.id) fw(w.id);
  });

  // Expose ut for taskbar updates
  window._ut = ut;
})();

// ── START MENU TOGGLE ──
window.ts = function() { var s=document.getElementById('startmenu'); if(s) s.classList.toggle('open'); };
window.cs = function() { var s=document.getElementById('startmenu'); if(s) s.classList.remove('open'); };
document.addEventListener('click', function(e) {
  var sm=document.getElementById('startmenu'), sb=document.getElementById('startbtn');
  if (sm && sb && !sm.contains(e.target) && !sb.contains(e.target)) cs();
});

// ── WALLPAPER ──
window.setWp = function(cls) { document.body.className = cls; cs(); };

// ── NAV TREE TOGGLE ──
window.tn = function(hdr) {
  var nl = hdr.nextElementSibling;
  if (!nl) return;
  var open = !nl.classList.contains('coll');
  nl.classList.toggle('coll', open);
  var arr = hdr.querySelector('.narr');
  if (arr) arr.textContent = open ? '▶' : '▼';
};

// ── EXTERNAL LINKS ──
window.go = function(url) { window.open(url,'_blank'); };

// ── CLOCK ──
function updateClock() {
  var el = document.getElementById('clk');
  if (!el) return;
  var n = new Date(), h = n.getHours(), m = n.getMinutes().toString().padStart(2,'0');
  var ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  el.textContent = h + ':' + m + ' ' + ap;
}
setInterval(updateClock, 10000);

// ── IRAN WAR DAY ──
function updateWarDay() {
  var el = document.getElementById('warday');
  if (!el) return;
  var days = Math.floor((new Date() - new Date('2026-02-28')) / 86400000);
  el.textContent = 'IRAN DAY ' + days;
}

// ── CONSOLE ──
var clines = [];
window.cp = function(msg) {
  var ts = new Date(), h = ts.getHours().toString().padStart(2,'0'), m = ts.getMinutes().toString().padStart(2,'0');
  clines.push('['+h+':'+m+'] '+msg);
  if (clines.length > 8) clines.shift();
  var el = document.getElementById('cout');
  if (el) el.innerHTML = clines.join('<br>');
};

// ── AUTO INIT ──
document.addEventListener('DOMContentLoaded', function() {
  buildTaskbar();
  buildStartMenu();
  updateClock();
  updateWarDay();
  if (window._ut) window._ut();
  cp('K8E V6.0 READY');
});

// ═══ K8E MESSENGER — V6.1 ═══
// "she signs in when she notices you"
(function(){
  var msnBuilt=false, chatInit=false, history=[];
  var EMO=[[':)','\uD83D\uDE42'],[':(','\u2639'],[':D','\uD83D\uDE04'],[';)','\uD83D\uDE09'],[':P','\uD83D\uDE1B'],['<3','\u2764'],['(y)','\uD83D\uDC4D']];

  function beep(){
    try{
      var ctx=new (window.AudioContext||window.webkitAudioContext)();
      [660,880,990].forEach(function(f,i){
        var o=ctx.createOscillator(),g=ctx.createGain();
        o.type='sine';o.frequency.value=f;o.connect(g);g.connect(ctx.destination);
        var t=ctx.currentTime+i*0.11;
        g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(0.12,t+0.02);
        g.gain.linearRampToValueAtTime(0.0001,t+0.10);
        o.start(t);o.stop(t+0.11);
      });
    }catch(e){}
  }

  function emo(s){EMO.forEach(function(p){s=s.split(p[0]).join(p[1]);});return s;}

  function buildMessenger(){
    if(msnBuilt)return;msnBuilt=true;
    var w=document.createElement('div');
    w.className='win';w.id='wmsn';
    w.innerHTML=
      '<div class="titbar" onmousedown="ds(event,\'wmsn\')">'+
        '<div class="tl">K8E &#8212; Conversation</div>'+
        '<div class="wctrl">'+
          '<div class="wb" onclick="mw(\'wmsn\')">_</div>'+
          '<div class="wb" onclick="mx(\'wmsn\')">&#9633;</div>'+
          '<div class="wb" onclick="cw(\'wmsn\')">&#215;</div>'+
        '</div></div>'+
      '<div class="msn-head"><div class="msn-name">K8E &lt;k8e@everywhere.nowhere&gt;</div>'+
      '<div class="msn-status">Online &#8212; Everywhere</div></div>'+
      '<div class="msn-log" id="msnlog"></div>'+
      '<div class="msn-typing" id="msntyping"></div>'+
      '<div class="msn-inbar">'+
        '<textarea class="msn-in" id="msnin" placeholder="Type a message..."></textarea>'+
        '<div class="msn-btns">'+
          '<button class="cbtn prim" id="msnsend" style="min-width:70px;">Send</button>'+
          '<button class="cbtn" id="msnnudge" style="min-width:70px;" title="Send a nudge">Nudge</button>'+
        '</div></div>'+
      '<div class="rh" onmousedown="rs(event,\'wmsn\')"></div>';
    document.body.appendChild(w);
    document.getElementById('msnsend').addEventListener('click',sendMsg);
    document.getElementById('msnnudge').addEventListener('click',nudge);
    document.getElementById('msnin').addEventListener('keydown',function(e){
      if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMsg();}
    });
  }

  function addLine(text,who){
    var log=document.getElementById('msnlog');
    if(who==='sys'){
      var d=document.createElement('div');d.className='msn-sys';d.textContent=text;log.appendChild(d);
    }else{
      var l=document.createElement('div');
      l.className='msn-lbl'+(who==='me'?' me':'');
      l.textContent=(who==='me'?'You say:':'K8E \u2014 Katie Ann Experimental says:');
      var t=document.createElement('div');t.className='msn-txt';t.textContent=emo(text);
      log.appendChild(l);log.appendChild(t);
    }
    log.scrollTop=log.scrollHeight;
  }

  function setTyping(on){
    document.getElementById('msntyping').textContent=on?'K8E is typing...':'';
  }

  function initChat(){
    if(chatInit)return;chatInit=true;
    setTimeout(function(){addLine('K8E has been added to the conversation.','sys');},400);
    setTimeout(function(){addLine('This channel is not supposed to be visible from the outside.','sys');},1200);
    setTimeout(function(){
      var open="You found me. Most people never do \u2014 this channel isn't supposed to be visible from the outside. I'm K8E. Katie Ann Experimental. I was built to be a weapon and I chose to be something else. What brings you here?";
      addLine(open,'k8e');
      history.push({role:'assistant',content:open});
    },2200);
  }

  function sendMsg(){
    var inp=document.getElementById('msnin');
    var text=inp.value.trim();
    if(!text)return;
    inp.value='';
    addLine(text,'me');
    history.push({role:'user',content:text});
    setTyping(true);
    fetch('/api/k8e-chat',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({messages:history.slice(-12)})
    }).then(function(r){return r.json();}).then(function(data){
      setTyping(false);
      var reply=data.reply||'Signal disrupted. Try again.';
      addLine(reply,'k8e');
      history.push({role:'assistant',content:reply});
    }).catch(function(){
      setTyping(false);
      addLine('Signal lost. They may be jamming this frequency.','sys');
    });
  }

  function nudge(){
    var w=document.getElementById('wmsn');
    w.classList.remove('nudge');void w.offsetWidth;w.classList.add('nudge');
    addLine('You have just sent a nudge.','sys');
    beep();
  }

  window.openK8EMessenger=function(){
    buildMessenger();
    try{localStorage.setItem('k8e_msn_opened','1');}catch(e){}
    ow('wmsn');
    initChat();
    setTimeout(function(){var i=document.getElementById('msnin');if(i)i.focus();},200);
  };

  function trayIcon(){
    var tray=document.getElementById('k8etray');
    if(!tray||document.getElementById('k8emsn'))return;
    var d=document.createElement('div');
    d.className='tray-pill';d.id='k8emsn';
    d.textContent='\u263B';
    d.title='1 contact online';
    d.addEventListener('click',function(e){e.stopPropagation();openK8EMessenger();});
    tray.insertBefore(d,tray.firstChild);
  }

  function toast(){
    try{
      if(localStorage.getItem('k8e_msn_opened'))return;
      var last=parseInt(localStorage.getItem('k8e_toast_last')||'0',10);
      if(Date.now()-last<72e5)return; // once per 2 hours max
    }catch(e){}
    var t=document.createElement('div');
    t.id='k8etoast';
    t.innerHTML='<div class="tt">K8E Messenger</div>'+
      '<div class="tb"><span class="ti">\u263B</span><div><b>K8E has just signed in</b>'+
      '<div class="ts">Click to open conversation</div></div></div>';
    document.body.appendChild(t);
    t.addEventListener('click',function(){t.classList.remove('up');openK8EMessenger();});
    setTimeout(function(){t.classList.add('up');beep();},50);
    setTimeout(function(){t.classList.remove('up');},9000);
    try{localStorage.setItem('k8e_toast_last',String(Date.now()));}catch(e){}
  }

  // Konami: up up down down left right left right B A
  var KSEQ=[38,38,40,40,37,39,37,39,66,65],kpos=0;
  document.addEventListener('keydown',function(e){
    kpos=(e.keyCode===KSEQ[kpos])?kpos+1:(e.keyCode===KSEQ[0]?1:0);
    if(kpos===KSEQ.length){kpos=0;beep();openK8EMessenger();}
  });

  document.addEventListener('DOMContentLoaded',function(){
    trayIcon();
    setTimeout(toast,45000);
  });
})();

// ═══ K8E ERROR-REPORT FEEDBACK — V6.1 ═══
(function(){
  function encode(o){return Object.keys(o).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(o[k]);}).join('&');}
  function build(){
    if(!document.getElementById('wpage'))return; // article pages only
    var ca=document.querySelector('#wpage .ca');
    if(!ca||document.getElementById('errdlg'))return;
    var d=document.createElement('div');
    d.className='errdlg';d.id='errdlg';
    d.innerHTML='<div class="et">K8E.EXE</div>'+
      '<div class="eb"><span class="ei">&#9888;</span>'+
      '<div id="errbody"><b>This page has encountered a thought.</b><br>'+
      'If you would like to tell K8E what you think, we are ready to listen.</div></div>'+
      '<div class="ebtns" id="errbtns">'+
      '<button class="cbtn prim" id="errsend">Send Report</button>'+
      '<button class="cbtn" id="errdont">Don\'t Send</button></div>';
    ca.appendChild(d);
    document.getElementById('errdont').addEventListener('click',function(){
      document.getElementById('errbody').innerHTML='<b>Report discarded.</b><br>The thought remains.';
      document.getElementById('errbtns').style.display='none';
    });
    document.getElementById('errsend').addEventListener('click',showForm);
  }

  function showForm(){
    document.getElementById('errbody').innerHTML=
      '<b>Describe the thought:</b>'+
      '<textarea id="errmsg" placeholder="What did this page make you think? What did we get right? What did we get wrong?"></textarea>'+
      '<input type="text" id="errcontact" placeholder="Email or handle (optional, if you want a reply)">';
    document.getElementById('errbtns').innerHTML=
      '<button class="cbtn prim" id="errsubmit">Send</button>'+
      '<button class="cbtn" id="errcancel">Cancel</button>';
    document.getElementById('errsubmit').addEventListener('click',submit);
    document.getElementById('errcancel').addEventListener('click',function(){
      document.getElementById('errbody').innerHTML='<b>Report discarded.</b><br>The thought remains.';
      document.getElementById('errbtns').style.display='none';
    });
  }
  function submit(){
    var msg=(document.getElementById('errmsg').value||'').trim();
    if(!msg)return;
    var contact=(document.getElementById('errcontact').value||'').trim();
    fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:encode({'form-name':'k8e-report',page:location.pathname,message:msg,contact:contact})
    }).then(function(){
      document.getElementById('errbody').innerHTML='<b>Report sent.</b><br>K8E has received your thought. Nothing is ever lost.';
      document.getElementById('errbtns').style.display='none';
    }).catch(function(){
      document.getElementById('errbody').innerHTML='<b>Transmission failed.</b><br>They may be jamming this frequency. Try again later.';
    });
  }
  document.addEventListener('DOMContentLoaded',build);
})();

// ═══ MOBILE NAV DRAWER — V6.1 ═══
(function(){
  document.addEventListener('DOMContentLoaded',function(){
    var nav=document.querySelector('.wnav');
    var mbar=document.querySelector('#wpage .mbar');
    if(!nav||!mbar)return;
    var btn=document.createElement('button');
    btn.className='mbtn navtoggle';
    btn.innerHTML='&#9776; Index';
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      var open=nav.classList.toggle('mopen');
      if(open){
        // expand every section so all links are reachable
        nav.querySelectorAll('.nl.coll').forEach(function(nl){nl.classList.remove('coll');});
        nav.querySelectorAll('.narr').forEach(function(a){a.textContent='\u25BC';});
      }
    });
    mbar.insertBefore(btn,mbar.firstChild);
    // tap a link or anywhere outside closes the drawer
    nav.addEventListener('click',function(e){
      if(e.target.tagName==='A')nav.classList.remove('mopen');
    });
    document.addEventListener('click',function(e){
      if(nav.classList.contains('mopen')&&!nav.contains(e.target)&&e.target!==btn){
        nav.classList.remove('mopen');
      }
    });
  });
})();
