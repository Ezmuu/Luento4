import express from "express";

const app = express();
const port = 3000;

const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1424736440805494825/9OGEqt6vdd4FUeeaqIXJfmSsQqKcujR0f47WYhRvjDT9CZPULaGYu1M0n0CObZjNtkH8";

app.use(express.json());

app.post("/notify", (req, res) => {
  const {message} = req.body;

  if (!message) {
    return res.status(400).json({error: "Message is required"});
  }

  fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({content: message}),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Discord responded with status ${r.status}`);
      }
      res.json({status: "Message sent.."});
    })
    .catch((error) => {
      console.error("Error sending to Discord", error);
      res.status(500).json({error: "Failed sending your message"});
    });
});

app.listen(port, () => {
  console.log(`Sever running at localhost : ${port}`);
});
