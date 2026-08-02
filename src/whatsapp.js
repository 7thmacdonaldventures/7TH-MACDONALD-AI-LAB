const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const { saveCustomer, getCustomer } = require("./customerMemory");
const { askAI } = require("./ai");

// Create WhatsApp client

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox"
        ]
    }
});

// QR Code

client.on("qr", (qr) => {
    console.log("Scan QR Code:");
    qrcode.generate(qr, { small: true });
});

// Ready

client.on("ready", () => {
    console.log("WhatsApp AI Assistant is ready!");
});

// Incoming message

client.on("message", async (message) => {

    try {

        // Ignore WhatsApp Status
        if (message.from === "status@broadcast") {
            return;
        }

        // Ignore Group Chats
        if (message.from.includes("@g.us")) {
            console.log("Group message ignored");
            return;
        }

        const phone = message.from;
        const userMessage = message.body;

        console.log("=================================");
        console.log("New message received");
        console.log("From:", phone);
        console.log("Message:", userMessage);
        console.log("=================================");

        getCustomer(phone, async (customer) => {

            if (customer) {
                console.log("Returning customer detected");
            } else {
                console.log("New customer detected");
            }

            try {

                // Previous conversation history
                const history = [];

                // Ask Ollama AI
                const aiReply = await askAI(
                    userMessage,
                    history,
                    customer
                );

                // Send reply
                await message.reply(aiReply);

                console.log("AI reply sent successfully.");

                // Save latest conversation
                saveCustomer(
                    phone,
                    "WhatsApp Customer",
                    userMessage
                );

            } catch (error) {

                console.log("AI Reply Error:", error.message);

                await message.reply(
                    "Sorry, I am having trouble responding at the moment. Please try again shortly."
                );

            }

        });

    } catch (error) {

        console.log("Message Error:", error);

    }

});

// Start Client

client.initialize();