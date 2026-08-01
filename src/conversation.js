const fs = require("fs");
const path = require("path");

const conversationFolder = path.join(__dirname, "../data/conversations");

// Create folder if it doesn't exist
if (!fs.existsSync(conversationFolder)) {
    fs.mkdirSync(conversationFolder, { recursive: true });
}

// Convert WhatsApp IDs into safe filenames
function getFile(customerID) {
    const safeID = customerID.replace(/[<>:"/\\|?*@]/g, "_");
    return path.join(conversationFolder, `${safeID}.json`);
}

function getConversation(customerID) {
    try {
        const file = getFile(customerID);

        if (!fs.existsSync(file)) {
            return [];
        }

        return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (error) {
        console.error("Conversation read error:", error.message);
        return [];
    }
}

function saveMessage(customerID, role, content) {
    try {
        const file = getFile(customerID);

        const conversation = getConversation(customerID);

        conversation.push({
            role,
            content,
            time: new Date().toISOString()
        });

        fs.writeFileSync(
            file,
            JSON.stringify(conversation, null, 2),
            "utf8"
        );
    } catch (error) {
        console.error("Conversation save error:", error.message);
    }
}

module.exports = {
    getConversation,
    saveMessage
};