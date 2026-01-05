import express from "express";
import SampQuery from "samp-query-ts";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.API_PORT || 7878;

const samp = new SampQuery({
  ip: process.env.SAMP_IP,
  port: parseInt(process.env.SAMP_PORT) || 7777,
  timeout: 3000,
});

app.get("/", async (req, res) => {
  try {
    const data = await samp.getServerInfo();
    const playersMap = await samp.getServerPlayers();
    const players = Array.from(playersMap.values()).map(p => p.name);

    res.json({
      online: true,
      name: data.name,
      gamemode: data.gameMode,
      language: data.language,
      count: data.players.current,
      max: data.players.max,
      players: players,
    });
  } catch (err) {
    res.json({ online: false });
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}...`);
});
