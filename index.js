const express = require("express");
const { Client, GatewayIntentBits } = require("discord.js");

const app = express();
app.use(express.json());

// ===== DISCORD BOT =====
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

const TOKEN = process.env.TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// ===== WEBHOOK ENDPOINT =====
app.post("/webhook", express.text({ type: "*/*" }), async (req, res) => {
  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    const message = req.body;

    await channel.send(String(message));

    res.status(200).send("OK");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
});

// health check
app.get("/", (req, res) => {
  res.send("Bot is running on Fly.io");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Web server running on port ${PORT}`);
});

// login bot
client.login(TOKEN);