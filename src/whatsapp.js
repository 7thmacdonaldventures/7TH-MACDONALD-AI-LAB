const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const { askAI } = require("./ai");
const { saveCustomer, getCustomer } = require("./memory");
const { saveLead } = require("./leads");
const { saveMessage, getConversation } = require("./conversation");

const client = new Client({
    puppeteer: {
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage"
        ]
    }
}); 


// QR Code
client.on("qr", (qr) => {
    console.log("📱 Scan the QR code with WhatsApp");
    qrcode.generate(qr, { small: true });
});


// Ready
client.on("ready", () => {
    console.log("✅ MAC AI WhatsApp Assistant is ready!");
});


// Incoming Message
client.on("message", async (message) => {

    if (message.from === "status@broadcast") {
        return;
    }

    if (message.from.endsWith("@g.us")) {
        return;
    }


    try {

        const customerID = message.from;
        const userMessage = message.body.trim();


        console.log("📩 Incoming message:", userMessage);


        // Save customer message
        saveMessage(
            customerID,
            "user",
            userMessage
        );


        // Customer Memory
        let customer = getCustomer(customerID);


        if (!customer) {

            saveCustomer(customerID, {

                customerID: customerID,
                firstMessage: userMessage,
                createdAt: new Date().toISOString()

            });

            console.log("✅ New customer created");

        } else {

            saveCustomer(customerID, {

                lastMessage: userMessage,
                lastSeen: new Date().toISOString()

            });

            console.log("✅ Returning customer updated");
        }



        // Lead Detection
        const keywords = [

            "price",
            "cost",
            "business",
            "website",
            "chatbot",
            "automation",
            "assistant",
            "ai",
            "service",
            "company"

        ];


        const lowerMessage = userMessage.toLowerCase();


        if (keywords.some(word => lowerMessage.includes(word))) {


            saveLead({

                customerID: customerID,
                message: userMessage,
                status: "Potential Client",
                date: new Date().toISOString()

            });


            console.log("✅ Lead saved");

        }



        // Load previous conversation
        const history = getConversation(customerID);



        // Ask AI
        const reply = await askAI(
            userMessage,
            history,
            customer
        );



        // Save AI response
        saveMessage(
            customerID,
            "assistant",
            reply
        );



        // Send WhatsApp reply
        await message.reply(reply);


        console.log("✅ Reply sent");


    } catch (error) {


        console.error(
            "WhatsApp Error:",
            error
        );


        await message.reply(
            "Sorry, I am temporarily unavailable. Please try again shortly."
        );

    }

});


client.initialize();