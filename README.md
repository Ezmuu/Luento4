# Luento4 — Webhook (Discord) & WebSocket

Kaksi pientä Node-projektia:
- **Webhook/** — Express-API, joka lähettää viestin Discordiin webhookilla
- **Websocket/** — WebSocket-echo-palvelin (`ws`-kirjastolla)

## Hakemistorakenne
Luento4/
├─ Webhook/
│ ├─ server.js # Express + Discord webhook
│ └─ package.json
└─ Websocket/
├─ server2.js # ws-echo-palvelin
└─ package.json

yaml
Copy code

---

## 1) Webhook — Discord-ilmoitukset

### Asennus & käynnistys
```bash
cd Webhook
npm install
# Aseta ympäristömuuttuja tähän istuntoon ja käynnistä:
# PowerShell:
#   $env:DISCORD_WEBHOOK_URL="https://discord.com/api/webhooks/...."
# CMD:
#   set DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/....
npm start   # tai: node server.js
Palvelin käynnistyy: http://localhost:3000

server.js käyttää ESM-syntaksia (import). Varmista package.json:ssa "type": "module".

Endpoint
POST /notify — lähetä viesti Discordiin

Body (JSON): { "message": "Hei Discord!" }

Testit:

bash
Copy code
# curl
curl -X POST http://localhost:3000/notify \
  -H "Content-Type: application/json" \
  -d '{"message":"Hei Discord!"}'
PowerShell:

powershell
Copy code
Invoke-RestMethod -Uri http://localhost:3000/notify -Method Post `
  -ContentType 'application/json' -Body '{"message":"Hei Discord!"}'
Vinkkejä

Älä commitoi webhook-osoitetta. Voit käyttää .env-tiedostoa:

npm i dotenv ja lisää import 'dotenv/config' alkuun

.env: DISCORD_WEBHOOK_URL=...

2) Websocket — echo-palvelin
Asennus & käynnistys
bash
Copy code
cd Websocket
npm install
node server2.js
# -> WS server listening on ws://localhost:8080
Testaa
A) wscat (npx)

bash
Copy code
npx wscat -c ws://localhost:8080
# kirjoita viesti -> palvelin vastaa "Echo: <viesti>"
B) Selaintesti (tallenna esim. client.html):

html
Copy code
<!doctype html><meta charset="utf-8">
<h1>Websocket treeni</h1>
<input id="msg" autofocus><button onclick="send()">Send</button>
<pre id="log"></pre>
<script>
  const log = (t)=>document.getElementById('log').textContent+=t+"\n";
  const ws = new WebSocket("ws://localhost:8080");
  ws.onopen = ()=> log("Connected");
  ws.onmessage = e => log("server: " + e.data);
  function send(){
    const v = document.getElementById('msg').value.trim();
    if(!v) return;
    ws.send(v); log("you: " + v);
    document.getElementById('msg').value="";
  }
</script>
Vianetsintä (nopea)
Webhook 400/500: lähetä Content-Type: application/json ja JSON-body { "message": "..." }. Tarkista DISCORD_WEBHOOK_URL.

Portti varattu: muuta porttia (Webhook: PORT env; WS: vaihda 8080 koodissa).

Cannot find module 'express'/'ws': suorita npm install oikeassa kansiossa (Webhook/Websocket).
