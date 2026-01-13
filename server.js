import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const ADMIN_PASSWORD = "RTSK.EXE"; // CHANGE ÇA

let chats = [];
let id = 0;

// USER
app.post("/user/send", (req, res) => {
  chats.push({ id: ++id, user: req.body.message, reply: null });
  res.json({ ok: true });
});

app.get("/user/messages", (req, res) => {
  res.json(chats);
});

// ADMIN (protégé)
app.post("/admin/login", (req, res) => {
  if (req.body.password === ADMIN_PASSWORD) {
    res.json({ ok: true });
  } else {
    res.status(401).json({ ok: false });
  }
});

app.get("/admin/messages", (req, res) => {
  res.json(chats.filter(c => !c.reply));
});

app.post("/admin/reply", (req, res) => {
  const chat = chats.find(c => c.id === req.body.id);
  if (chat) chat.reply = req.body.reply;
  res.json({ ok: true });
});

app.listen(3000, () => console.log("Serveur OK"));
