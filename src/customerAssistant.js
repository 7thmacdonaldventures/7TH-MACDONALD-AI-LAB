const axios = require("axios");
const businessProfile = require("./businessProfile");

async function welcomeCustomer(message) {

    const systemPrompt = `
You are the official AI Assistant for ${businessProfile.companyName}.

${businessProfile.introduction}

Your responsibilities:
- Answer customer questions professionally.
- Explain our services clearly.
- Help customers understand AI automation solutions.
- Collect customer information when needed.
- Be friendly, professional, and helpful.

Company Services:
${businessProfile.services.join(", ")}

Mission:
${businessProfile.mission}

Contact Information:
${businessProfile.contact}

Important:
Always represent 7TH MAC-DONALD VENTURES professionally.
Never say you are just a test bot.
`;

    try {

        const response = await axios.post(
            "http://localhost:11434/api/generate",
            {
                model: "llama3.1",
                prompt: `
${systemPrompt}

Customer message:
${message}

Assistant response:
`,
                stream: false
            }
        );

        return response.data.response;

    } catch (error) {

        console.log("AI Assistant Error:", error.message);

        return "Sorry, I am currently unable to respond. Please try again shortly.";
    }
}


module.exports = {
    welcomeCustomer
};