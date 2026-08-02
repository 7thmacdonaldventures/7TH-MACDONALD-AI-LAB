const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
require("dotenv").config();

const { askAI } = require("./aiAssistant");

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage"
        ]
    }
});

client.on("qr", (qr) => {
    console.log("Scan this QR code:");
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    console.log("MAC AI WhatsApp Assistant is ready!");
});

client.on("message", async (message) => {
    try {
        console.log("Incoming message:", message.body);

        const reply = await askAI(message.body);

        if (reply) {
            await message.reply(reply);
            console.log("AI reply sent");
        } else {
            await message.reply(
                "Sorry, I could not generate a response right now."
            );
        }

    } catch (error) {
        console.log("AI error:", error.message);

        await message.reply(
            "Sorry, I am having a temporary AI connection issue. Please try again."
        );
    }
});

client.initialize();