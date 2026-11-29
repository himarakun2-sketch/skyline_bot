
const http = require("http");
const pino = require("pino");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("SKYLINE BOT is running!");
});

server.listen(process.env.PORT || 3000);

async function startBot() {
  const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason
  } = await import("@whiskeysockets/baileys");

  const { state, saveCreds } =
    await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: "silent" }),
    markOnlineOnConnect: false
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, lastDisconnect }) => {
    if (connection === "open") {
      console.log("SKYLINE BOT CONNECTED!");
    }

    if (connection === "close") {
      const code = lastDisconnect?.error?.output?.statusCode;

      if (code !== DisconnectReason.loggedOut) {
        startBot();
      } else {
        console.log("WhatsApp logged out.");
      }
    }
  });

  sock.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;

    for (const msg of messages) {
      if (!msg.message || msg.key.fromMe) continue;

      const chat = msg.key.remoteJid;

      // Bot hanya merespons grup
      if (!chat?.endsWith("@g.us")) continue;

      const text =
        msg.message.conversation ||
        msg.message.extendedTextMessage?.text ||
        "";

      const command = text.trim().toLowerCase();

      if (command === ".menu") {
        await sock.sendMessage(chat, {
          text: `🤖 SKYLINE BOT

📸 IMAGE MENU
.hd

🎮 GAME MENU
.teka
.jawab
.quiz

🎉 FUN MENU
.pantun
.fact
.jodoh

SKYLINE BOT ACTIVE!`
        });
      }

      if (command === ".teka") {
        await sock.sendMessage(chat, {
          text: "🧩 TEKA-TEKI\n\nApa yang punya gigi tetapi tidak bisa makan?\n\nKetik .jawab sisir untuk menjawab!"
        });
      }

      if (command.startsWith(".jawab ")) {
        const answer = command.slice(7).trim();

        if (answer === "sisir") {
          await sock.sendMessage(chat, {
            text: "🎉 BENAR! Jawabannya adalah SISIR!"
          });
        } else {
          await sock.sendMessage(chat, {
            text: "❌ Belum benar! Coba lagi!"
          });
        }
      }

      if (command === ".quiz") {
        await sock.sendMessage(chat, {
          text: "🌍 QUIZ\n\nApa ibu kota Indonesia?\n\nJawab: .jawab jakarta"
        });
      }

      if (command === ".pantun") {
        await sock.sendMessage(chat, {
          text: "🌸 Pergi ke pasar membeli ketan,\nPulangnya membawa buah delima.\nSKYLINE BOT siap menemani kalian,\nBikin grup makin ramai bersama!"
        });
      }

      if (command === ".fact") {
        await sock.sendMessage(chat, {
          text: "💡 FAKTA UNIK\nGurita memiliki tiga jantung!"
        });
      }

      if (command === ".jodoh") {
        await sock.sendMessage(chat, {
          text: "💞 Fitur kecocokan SKYLINE akan segera hadir!"
        });
      }
    }
  });
}

startBot().catch(console.error);
    
