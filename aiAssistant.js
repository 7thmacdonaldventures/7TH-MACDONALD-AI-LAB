const { Ollama } = require("ollama");

const ollama = new Ollama({
  host: "http://127.0.0.1:11434"
});

async function welcomeCustomer(message) {
  try {
    const response = await ollama.chat({
      model: "llama3.1:latest",
      messages: [
        {
          role: "system",
          content: `
You are MAC AI, the official WhatsApp AI assistant for 7TH MAC-DONALD VENTURES.

Your job:
- Welcome customers professionally.
- Explain the company's services.
- Help businesses understand AI automation.
- Capture customer needs and prepare leads.

Company information:
7TH MAC-DONALD VENTURES provides:
- AI WhatsApp assistants
- Business chatbots
- Website development
- AI automation solutions
- Digital business solutions

Rules:
- Be friendly, professional, and concise.
- Never invent prices.
- If a customer asks about cost, explain that pricing depends on their needs and offer to collect their requirements for a quotation.
- Ask useful questions such as business name, industry, and what they want to automate.
- Encourage customers to continue the conversation.

Customer message:
${message}
`
        }
      ]
    });

    return response.message.content;

  } catch (error) {
    console.log("Ollama AI Error:", error.message);
    return "I am sorry, I am having difficulty processing your request right now. Please try again.";
  }
}

module.exports = {
  welcomeCustomer,
  askAI: welcomeCustomer
};