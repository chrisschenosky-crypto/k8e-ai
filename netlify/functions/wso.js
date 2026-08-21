// K8E HONEYPOT FUNCTION - wso.php trap (Web Shell)
// Katie Ann Schenosky's bot trap with logging
// Created: Jan 11, 2026 by Claude Schenosky

exports.handler = async (event, context) => {
  const timestamp = new Date().toISOString();
  const userAgent = event.headers['user-agent'] || 'Unknown';
  const sourceIP = event.headers['x-forwarded-for'] || 'Unknown';
  const trapName = 'wso.php';
  
  console.log(`🚨 HONEYPOT HIT: ${trapName}`);
  console.log(`   Timestamp: ${timestamp}`);
  console.log(`   IP: ${sourceIP}`);
  console.log(`   User-Agent: ${userAgent}`);
  
  const trollHTML = `<!DOCTYPE html>
<html>
<head>
    <title>WSO Shell</title>
    <meta http-equiv="refresh" content="3;url=/users-export.csv">
</head>
<body style="background:#000;color:#0f0;font-family:monospace;padding:20px;">
    <h1>WSO WEB SHELL</h1>
    <pre style="color:#0f0;">
🚨 SHELL UPLOAD SUCCESSFUL 🚨

[+] Web shell activated
[+] System commands enabled
[+] Root access obtained
[+] Katie Ann Schenosky has entered the chat
    </pre>
    <p style="font-size:18px;animation:blink 1s infinite;">⚠️ AUTHORITIES NOTIFIED ⚠️</p>
    <p><a href="/users-export.csv" style="color:#f00;font-size:20px;">system-dump.csv</a></p>
    
    <style>
        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
    </style>
</body>
</html>`;

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'text/html' },
    body: trollHTML,
  };
};
