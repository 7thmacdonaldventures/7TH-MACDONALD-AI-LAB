// ============================================
// 7TH MAC-DONALD VENTURES AI LAB
// Customer Assistant Module
// ============================================

class CustomerAssistant {
    constructor(companyName) {
        this.companyName = companyName;
        this.conversationHistory = [];
    }

    welcomeCustomer(customerName) {
        const message = 
        `Hello ${customerName}, welcome to ${this.companyName}. 
How can I assist you today?`;

        this.saveConversation("Assistant", message);
        return message;
    }

    answerQuestion(question) {
        let response;

        const lowerQuestion = question.toLowerCase();

        if (lowerQuestion.includes("price") || lowerQuestion.includes("cost")) {
            response = 
            "Our team will provide you with the latest pricing information and available packages.";
        }

        else if (lowerQuestion.includes("order")) {
            response = 
            "I can help you with your order. Please provide your order details.";
        }

        else if (lowerQuestion.includes("contact")) {
            response =
            "You can contact our customer support team for further assistance.";
        }

        else if (lowerQuestion.includes("service")) {
            response =
            `${this.companyName} provides AI automation solutions, digital services, and business support tools.`;
        }

        else {
            response =
            "Thank you for your question. A customer specialist will assist you with more details.";
        }

        this.saveConversation("Customer", question);
        this.saveConversation("Assistant", response);

        return response;
    }


    saveConversation(sender, message) {
        this.conversationHistory.push({
            sender: sender,
            message: message,
            time: new Date().toLocaleString()
        });
    }


    showHistory() {
        return this.conversationHistory;
    }
}


module.exports = CustomerAssistant;