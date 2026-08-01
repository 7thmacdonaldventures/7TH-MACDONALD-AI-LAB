const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const axios = require("axios");

const N8N_WEBHOOK =
    "http://localhost:5678/webhook/whatsapp-ai";

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on("qr", (qr) => {
    console.log("Scan this QR code with WhatsApp:\n");
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    console.log("✅ WhatsApp AI Assistant is ready!");
});

client.on("message", async (message) => {
    try {
        console.log("Message received:", message.body);

        const response = await axios.post(
            N8N_WEBHOOK,
            {
                message: message.body,
                from: message.from
            },
            {
                timeout: 120000
            }
        );

        const aiReply =
            response.data.output ||
            response.data.text ||
            response.data.response ||
            "Sorry, I could not generate a response.";

        await message.reply(aiReply);

        console.log("Reply sent:", aiReply);

    } catch (error) {
        console.error(
            "Webhook error:",
            error.message
        );

        await message.reply(
            "Sorry, our AI assistant is temporarily unavailable. Please try again shortly."
        );
    }
});

client.initialize();