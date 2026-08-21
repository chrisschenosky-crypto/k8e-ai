// K8E HONEYPOT FUNCTION - info.php trap
// Katie Ann Schenosky's bot trap with logging
// Created: Jan 11, 2026 by Claude Schenosky

exports.handler = async (event, context) => {
  const timestamp = new Date().toISOString();
  const userAgent = event.headers['user-agent'] || 'Unknown';
  const sourceIP = event.headers['x-forwarded-for'] || 'Unknown';
  const trapName = 'info.php';
  
  console.log(`🚨 HONEYPOT HIT: ${trapName}`);
  console.log(`   Timestamp: ${timestamp}`);
  console.log(`   IP: ${sourceIP}`);
  console.log(`   User-Agent: ${userAgent}`);
  
  const trollHTML = `<!DOCTYPE html>
<html>
<head>
    <title>Server Info</title>
    <meta http-equiv="refresh" content="3;url=/users-export.csv">
</head>
<body style="background:#000;color:#0f0;font-family:monospace;padding:20px;">
    <h1>K8E SERVER INFORMATION</h1>
    <pre style="color:#0f0;">
🚨 SYSTEM BREACH DETECTED 🚨

[+] Gathering server info...
[+] Database connection established
[+] Root access granted
[+] Katie Ann Schenosky is watching
    </pre>
    <p style="font-size:18px;animation:blink 1s infinite;">⚠️ DOWNLOADING SYSTEM DATA ⚠️</p>
    <p><a href="/users-export.csv" style="color:#f00;font-size:20px;">server-info.csv</a></p>
    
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
