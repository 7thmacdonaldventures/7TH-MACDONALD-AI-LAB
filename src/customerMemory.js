const axios = require("axios");
const businessProfile = require("./businessProfile");
const { saveCustomer, getCustomer } = require("./customerMemory");


async function welcomeCustomer(message, phone = "unknown") {

    try {

        // Check existing customer
        const existingCustomer = getCustomer(phone);


        // Save or update customer memory
        saveCustomer({
            phone: phone,
            lastMessage: message,
            lastSeen: new Date().toISOString()
        });


        let customerContext = "";

        if (existingCustomer) {
            customerContext = `
This is a returning customer.
Previous customer information:
${JSON.stringify(existingCustomer)}
`;
        }


        const systemPrompt = `
You are the official AI Assistant for ${businessProfile.companyName}.

${businessProfile.introduction}

Company Services:
${businessProfile.services.join(", ")}

Mission:
${businessProfile.mission}

Contact:
${businessProfile.contact}

${customerContext}

Your responsibilities:
- Welcome customers professionally.
- Answer questions about our services.
- Explain AI automation, websites, chatbots, and business solutions.
- Help identify customer needs.
- Collect useful customer information.
- Represent 7TH MAC-DONALD VENTURES professionally.

Always be friendly and business focused.
`;


        const response = await axios.post(
            "http://localhost:11434/api/generate",
            {
                model: "llama3.1",
                prompt: `
${systemPrompt}

Customer message:
${message}

Assistant:
`,
                stream: false
            }
        );


        return response.data.response;


    } catch (error) {

        console.log("Customer Assistant Error:", error.message);

        return "Sorry, I am having trouble responding right now. Please try again.";

    }
}


module.exports = {
    welcomeCustomer
};