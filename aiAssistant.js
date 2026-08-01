const { Ollama } = require("ollama");

const ollama = new Ollama({
  host: "http://127.0.0.1:11434"
});

async function welcomeCustomer(message) {
  const response = await ollama.chat({
    model: "llama3.1:latest",
    messages: [
      {
        role: "system",
        content: "You are the AI assistant for 7TH MAC-DONALD VENTURES. Be friendly and professional."
      },
      {
        role: "user",
        content: message
      }
    ]
  });

  return response.message.content;
}

module.exports = {
  welcomeCustomer
};