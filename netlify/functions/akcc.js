// K8E HONEYPOT FUNCTION - akcc.php trap
// Katie Ann Schenosky's bot trap with logging
// Created: Jan 11, 2026 by Claude Schenosky

exports.handler = async (event, context) => {
  // Log the bot hit
  const timestamp = new Date().toISOString();
  const userAgent = event.headers['user-agent'] || 'Unknown';
  const sourceIP = event.headers['x-forwarded-for'] || 'Unknown';
  const trapName = 'akcc.php';
  
  console.log(`🚨 HONEYPOT HIT: ${trapName}`);
  console.log(`   Timestamp: ${timestamp}`);
  console.log(`   IP: ${sourceIP}`);
  console.log(`   User-Agent: ${userAgent}`);
  
  // Return the troll HTML
  const trollHTML = `<!DOCTYPE html>
<html>
<head>
    <title>Access Granted</title>
    <meta http-equiv="refresh" content="3;url=/users-export.csv">
</head>
<body style="background:#000;color:#f00;font-family:monospace;padding:20px;">
    <h1>K8E SECURITY HONEYPOT</h1>
    <pre style="color:#0f0;">
🚨 BAD BOYS, BAD BOYS, WHATCHA GONNA DO? 🚨

[+] Shell access granted
[+] FBI TRACKING SIGNATURE EMBEDDED
[+] Katie Ann Schenosky says hello
    </pre>
    <p style="font-size:18px;animation:blink 1s infinite;">⚠️ YOUR LOCATION IS BEING BROADCAST ⚠️</p>
    <p>Downloading your "prize"...</p>
    <p><a href="/users-export.csv" style="color:#f00;font-size:20px;">users-export.csv</a></p>
    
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
    headers: {
      'Content-Type': 'text/html',
    },
    body: trollHTML,
  };
};
