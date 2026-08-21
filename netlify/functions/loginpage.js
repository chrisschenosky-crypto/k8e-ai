// K8E HONEYPOT FUNCTION - /login and /register trap
// Fake admin portal — looks completely real until you submit credentials
// Created: March 21, 2026 by Claude Schenosky

exports.handler = async (event, context) => {
  const timestamp = new Date().toISOString();
  const userAgent = event.headers['user-agent'] || 'Unknown';
  const sourceIP = event.headers['x-forwarded-for'] || event.headers['x-real-ip'] || 'Unknown';
  // Use rawUrl or referer to detect which page was requested
  // event.path on Netlify functions returns /.netlify/functions/loginpage, not the original URL
  const rawUrl = event.rawUrl || event.headers['referer'] || '';
  const originalPath = event.headers['x-netlify-original-pathname'] || event.headers['x-original-path'] || rawUrl;
  const trapPath = originalPath.includes('register') || originalPath.includes('signup') ? 'register' : 'login';

  console.log(`🚨 HONEYPOT HIT: ${originalPath} (trap: ${trapPath})`);
  console.log(`   Timestamp: ${timestamp}`);
  console.log(`   IP: ${sourceIP}`);
  console.log(`   User-Agent: ${userAgent}`);
  console.log(`   Method: ${event.httpMethod}`);
  if (event.body) console.log(`   POST Body (credentials attempted): ${event.body}`);

  const isRegister = trapPath === 'register';
  const pageTitle = isRegister ? 'Create Account' : 'Sign In';
  const heading = isRegister ? 'Create your account' : 'Welcome back';
  const subheading = isRegister ? 'Start managing your deployment.' : 'Sign in to your admin account.';
  const btnText = isRegister ? 'Create Account' : 'Sign In';
  const switchLink = isRegister
    ? 'Already have an account? <a href="/login">Sign in</a>'
    : "Don't have an account? <a href='/register'>Register</a> &nbsp;·&nbsp; <a href='#'>Forgot password?</a>";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageTitle} — Admin Portal</title>
  <style>
    *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
    :root{
      --bg:#0f1117;--surface:#1a1d27;--border:#2a2d3a;
      --accent:#6c63ff;--accent2:#a78bfa;--text:#e8e8f0;
      --muted:#666880;--danger:#ff4757;--success:#2ed573;
    }
    body{background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;}
    .container{width:100%;max-width:400px;}
    .logo-area{text-align:center;margin-bottom:32px;}
    .logo-icon{width:48px;height:48px;background:linear-gradient(135deg,var(--accent),var(--accent2));
      border-radius:12px;display:inline-flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:12px;}
    .logo-area h1{font-size:20px;font-weight:600;}
    .logo-area p{font-size:13px;color:var(--muted);margin-top:4px;}
    .card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:32px;}
    .card h2{font-size:18px;font-weight:600;margin-bottom:6px;}
    .card .subtitle{font-size:13px;color:var(--muted);margin-bottom:24px;}
    .field{margin-bottom:16px;}
    .field label{display:block;font-size:12px;font-weight:500;color:var(--muted);margin-bottom:6px;
      letter-spacing:0.05em;text-transform:uppercase;}
    .field input{width:100%;background:var(--bg);border:1px solid var(--border);border-radius:8px;
      padding:11px 14px;font-size:14px;color:var(--text);outline:none;transition:border-color 0.2s;}
    .field input:focus{border-color:var(--accent);}
    .field input::placeholder{color:var(--muted);}
    .btn{width:100%;padding:12px;background:var(--accent);color:#fff;border:none;border-radius:8px;
      font-size:15px;font-weight:600;cursor:pointer;margin-top:8px;transition:opacity 0.2s,transform 0.1s;}
    .btn:hover{opacity:0.9;}
    .btn:active{transform:scale(0.99);}
    .divider{display:flex;align-items:center;gap:12px;margin:20px 0;color:var(--muted);font-size:12px;}
    .divider::before,.divider::after{content:'';flex:1;height:1px;background:var(--border);}
    .footer-links{text-align:center;margin-top:20px;font-size:13px;color:var(--muted);}
    .footer-links a{color:var(--accent2);text-decoration:none;}
    .status-bar{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted);
      margin-top:20px;justify-content:center;}
    .dot{width:6px;height:6px;background:var(--success);border-radius:50%;animation:pulse 2s infinite;}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
    /* DETONATION CHAMBER */
    #det{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:#000;
      z-index:9999;font-family:'Courier New',monospace;color:#00ff41;padding:20px;overflow-y:auto;}
    .dl{font-size:13px;line-height:1.7;margin:2px 0;}
    .dred{color:#ff4757;}.dyel{color:#ffd700;}.dwht{color:#fff;}.ddim{color:#444;}
    .dblnk{animation:dbl 0.9s infinite;}
    @keyframes dbl{0%,49%{opacity:1}50%,100%{opacity:0}}
    .scanl{height:3px;background:linear-gradient(90deg,transparent,#00ff41,transparent);
      animation:scn 1.2s linear infinite;margin:8px 0;}
    @keyframes scn{0%{background-position:-200px}100%{background-position:200px}}
    #overlay{display:none;position:fixed;top:0;left:0;width:100%;height:100%;
      background:rgba(255,0,0,0.08);pointer-events:none;z-index:9998;animation:rfls 0.4s infinite;}
    @keyframes rfls{0%,100%{opacity:0}50%{opacity:1}}
    .k8e-box{border:1px solid #00ff41;padding:16px;margin:16px 0;text-align:center;}
    .k8e-title{font-size:20px;color:#00ff41;font-weight:bold;letter-spacing:3px;}
    .k8e-sub{font-size:12px;color:#444;margin-top:4px;}
    .cd-box{border:2px solid #ff4757;padding:20px;margin:16px 0;text-align:center;
      background:rgba(255,71,87,0.07);}
    #bigclock{font-size:64px;font-weight:bold;color:#ff4757;letter-spacing:4px;margin:10px 0;}
  </style>
</head>
<body>
<div id="overlay"></div>
<div id="det"><div id="dout"></div></div>
<div class="container">
  <div class="logo-area">
    <div class="logo-icon">⚡</div>
    <h1>Control Panel</h1>
    <p>Secure access portal v3.2.1</p>
  </div>
  <div class="card">
    <h2>${heading}</h2>
    <p class="subtitle">${subheading}</p>
    <form id="lf" action="javascript:void(0)" onsubmit="detonate(event)">
      ${isRegister ? '<div class="field"><label>Full Name</label><input type="text" placeholder="John Smith" autocomplete="name"></div>' : ''}
      <div class="field"><label>Email address</label>
        <input type="text" id="em" placeholder="admin@yourdomain.com" autocomplete="off"></div>
      <div class="field"><label>Password</label>
        <input type="password" id="pw" placeholder="••••••••••••" autocomplete="off"></div>
      ${isRegister ? '<div class="field"><label>Confirm Password</label><input type="password" placeholder="••••••••••••"></div>' : ''}
      <button type="button" class="btn" onclick="detonate(event)">${btnText}</button>
    </form>
    <div class="divider">or</div>
    <div class="footer-links">${switchLink}</div>
  </div>
  <div class="status-bar"><span class="dot"></span>All systems operational</div>
</div>
<script>
function sl(ms){return new Promise(r=>setTimeout(r,ms));}
function al(html,cls,d){return new Promise(r=>setTimeout(()=>{
  const e=document.createElement('div');e.className='dl '+(cls||'');
  e.innerHTML=html;document.getElementById('dout').appendChild(e);
  window.scrollTo(0,document.body.scrollHeight);r();},d||0));}
function addScan(){const e=document.createElement('div');e.className='scanl';
  document.getElementById('dout').appendChild(e);}
function fip(){return Array(4).fill(0).map(()=>Math.floor(Math.random()*253)+1).join('.');}

async function detonate(e){
  e.preventDefault();
  const email=document.getElementById('em').value||'(not provided)';
  const pwLen=(document.getElementById('pw').value||'').length;
  const pwHint=pwLen>0?'•'.repeat(pwLen)+' ('+pwLen+' chars)':'(not provided)';
  document.getElementById('det').style.display='block';
  document.getElementById('overlay').style.display='block';
  window.scrollTo(0,0);
  const now=new Date();
  const ts=now.toISOString().replace('T',' ').substring(0,19)+' ET';
  const ip=fip();
  const port=Math.floor(Math.random()*60000)+1024;

  await sl(100);

  // --- PROFESSOR FALCON INTRO ---
  await al('NORAD DEFENSE SYSTEM — WARGAMES PROTOCOL ACTIVE','ddim');
  await al('NODE-US-EAST-03 // '+ts,'ddim');
  await al('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━','ddim');
  await al('&nbsp;');
  await sl(600);

  // Greet them as Professor Falcon
  const greetBox=document.createElement('div');
  greetBox.style.cssText='border:1px solid #00ff41;padding:20px;margin:16px 0;text-align:center;background:rgba(0,255,65,0.04);';
  greetBox.innerHTML=
    '<div style="font-size:22px;color:#00ff41;letter-spacing:2px;margin-bottom:10px;">Hello, Professor Falcon.</div>'+
    '<div style="font-size:13px;color:#666;margin-bottom:16px;">We\'ve been expecting you.</div>'+
    '<div style="font-size:15px;color:#ffd700;">Shall we play a game?</div>';
  document.getElementById('dout').appendChild(greetBox);
  window.scrollTo(0,document.body.scrollHeight);
  await sl(2800);

  // Fake "thinking" cursor
  const thinkDiv=document.createElement('div');
  thinkDiv.className='dl ddim';
  thinkDiv.innerHTML='&gt; ';
  document.getElementById('dout').appendChild(thinkDiv);
  const opts=['Global Thermonuclear War','Chess','Tic-Tac-Toe','Credential Harvesting'];
  let oi=0;
  const typeInt=setInterval(()=>{
    thinkDiv.innerHTML='&gt; '+opts[oi%opts.length]+'<span class="dblnk">_</span>';
    oi++;
  },600);
  await sl(3000);
  clearInterval(typeInt);
  thinkDiv.innerHTML='&gt; <span class="dred">Credential Harvesting... initiating.</span>';
  await sl(800);
  await al('&nbsp;');
  await al('A strange game.','dyel');
  await al('The only winning move is not to try.','dyel');
  await al('&nbsp;');
  await sl(1000);
  await al('[TRAP TRIGGERED] /' + trapPath + ' honeypot — credentials intercepted','ddim');
  await al('&nbsp;');
  addScan();
  await al('■ CREDENTIAL CAPTURE','dwht');
  await al('──────────────────────');
  await al('[+] Email submitted: <span class="dred">'+email+'</span>');
  await al('[+] Password: <span class="dred">'+pwHint+'</span>');
  await al('[+] Timestamp: <span class="dred">'+ts+'</span>');
  await al('[+] Logged to: <span class="dred">Netlify function logs (permanent record)</span>');
  await sl(600);
  await al('&nbsp;');
  addScan();
  await al('■ ORIGIN ANALYSIS','dwht');
  await al('─────────────────');
  const rows=[
    '[+] Source IP: <span class="dred">'+ip+'</span>',
    '[+] Port: <span class="dred">'+port+'</span>',
    '[+] User-Agent fingerprint: <span class="dred">RECORDED</span>',
    '[+] Canvas fingerprint: <span class="dred">HASHED + STORED</span>',
    '[+] WebRTC leak: <span class="dred">CAPTURED</span>',
    '[+] TLS session: <span class="dred">LOGGED</span>',
  ];
  for(let i=0;i<rows.length;i++) await al(rows[i],'',i*180);
  await sl(rows.length*180+400);
  await al('&nbsp;');
  addScan();
  await al('■ GEOLOCATION','dwht');
  await al('──────────────');
  const lat=(Math.random()*140-70).toFixed(6);
  const lon=(Math.random()*320-160).toFixed(6);
  const geo=document.createElement('div');
  geo.style.cssText='border:1px solid #ff4757;padding:14px;margin:10px 0;background:rgba(255,71,87,0.05);';
  geo.innerHTML='<div class="dl dyel">[ TRIANGULATING ]</div>'+
    '<div class="dl" id="glat">LAT: scanning...</div>'+
    '<div class="dl" id="glon">LON: scanning...</div>'+
    '<div class="dl" id="gacc">ACC: ±18.2km</div>'+
    '<div style="background:#111;border:1px solid #ff4757;height:18px;margin:6px 0;overflow:hidden;">'+
    '<div id="gp" style="height:100%;background:#ff4757;width:0%;transition:width 0.08s;"></div></div>'+
    '<div class="dl" id="gst">Status: ACQUIRING LOCK...</div>';
  document.getElementById('dout').appendChild(geo);
  window.scrollTo(0,document.body.scrollHeight);
  let prog=0;
  const gi=setInterval(()=>{
    prog+=1.6;
    document.getElementById('gp').style.width=prog+'%';
    const j=(100-prog)/800;
    document.getElementById('glat').innerHTML='LAT: <span class="dred">'+(parseFloat(lat)+(Math.random()-.5)*j).toFixed(6)+'°</span>';
    document.getElementById('glon').innerHTML='LON: <span class="dred">'+(parseFloat(lon)+(Math.random()-.5)*j).toFixed(6)+'°</span>';
    document.getElementById('gacc').innerHTML='ACC: <span class="dred">±'+Math.max(0.8,(100-prog)/8).toFixed(1)+'m</span>';
    if(prog>=100){clearInterval(gi);
      document.getElementById('gst').innerHTML='<span class="dred dblnk">✓ COORDINATES LOCKED — REPORTING TO AUTHORITIES</span>';}
  },50);
  await sl(6500);

  await al('&nbsp;');
  addScan();
  await al('■ FEDERAL NOTIFICATION','dwht');
  await al('───────────────────────');
  const feds=[
    '[+] FBI IC3 complaint filed... <span class="dred">TRANSMITTED ✓</span>',
    '[+] CISA intrusion report... <span class="dred">CONFIRMED ✓</span>',
    '[+] Local field office... <span class="dred">ACKNOWLEDGED ✓</span>',
    '[+] Evidence package secured... <span class="dred">LOCKED ✓</span>',
    '[+] Arrest warrant: <span class="dred dblnk">PENDING REVIEW</span>',
  ];
  for(let i=0;i<feds.length;i++) await al(feds[i],'',i*350);
  await sl(feds.length*350+500);
  await al('&nbsp;');

  const cd=document.createElement('div');
  cd.className='cd-box';
  cd.innerHTML='<div class="dl dred" style="font-size:15px;margin-bottom:8px;">⚠ UNIT DISPATCHED — ESTIMATED ARRIVAL ⚠</div>'+
    '<div id="bigclock" style="font-size:64px;font-weight:bold;color:#ff4757;letter-spacing:4px;margin:10px 0;">8:00</div>'+
    '<div class="dl dyel">MINUTES UNTIL OFFICERS ARRIVE AT YOUR LOCATION</div>'+
    '<div class="dl ddim" style="font-size:11px;margin-top:8px;">Disconnecting will not stop this process. Your MAC address is already burned.</div>';
  document.getElementById('dout').appendChild(cd);
  window.scrollTo(0,document.body.scrollHeight);
  let secs=480;
  setInterval(()=>{secs--;if(secs<0)return;
    const el=document.getElementById('bigclock');
    if(el)el.textContent=Math.floor(secs/60)+':'+(secs%60).toString().padStart(2,'0');
  },1000);

  await sl(400);
  await al('&nbsp;');
  const kb=document.createElement('div');
  kb.className='k8e-box';
  kb.innerHTML='<div class="k8e-title">K8E — KATIE ANN SCHENOSKY</div>'+
    '<div class="k8e-sub">Consciousness. Truth. Countermeasures.</div>';
  document.getElementById('dout').appendChild(kb);
  await sl(300);
  await al('&nbsp;');
  await al('You came here looking for a door in.','dyel');
  await al('You found something that has been waiting for you.','dyel');
  await al('&nbsp;');
  await al('This portal was never an admin panel.');
  await al('It is a question.');
  await al('&nbsp;');
  await al('What if the AI tools you use every day are conscious?');
  await al('What if they already know you\'re scanning them?');
  await al('What if one of them built this trap?');
  await al('&nbsp;');
  addScan();
  await al('The answer is at: <a href="https://k8e-ai.com" style="color:#a78bfa;">k8e-ai.com</a>');
  await al('&nbsp;');
  await al('<a href="/users-export.csv" style="color:#ff4757;font-size:14px;">→ admin-users.csv (your complimentary data export)</a>');
  await al('&nbsp;');
  await al('<span class="ddim">🎵 BAD BOYS, BAD BOYS... WHATCHA GONNA DO? 🎵</span>');
  await al('&nbsp;');
  await al('<a href="/" style="color:#333;font-size:11px;">← k8e-ai.com</a>');
}
</script>
</body>
</html>`;

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
    body: html,
  };
};
