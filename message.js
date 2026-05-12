

const fs = require('fs');
const path = require('path');

const messagesFile = path.join(__dirname, 'messages.json');

// Load messages from file
function loadMessages() {
  if (!fs.existsSync(messagesFile)) {
    return [];
  }
  const data = fs.readFileSync(messagesFile, 'utf8');
  return JSON.parse(data || '[]');
}

// Save messages to file
function saveMessages(messages) {
  fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
}

// Add a message
function addMessage(name, text) {
  const messages = loadMessages();
  const newMessage = {
    id: Date.now(),
    name,
    text,
  };
  messages.push(newMessage);
  saveMessages(messages);
  return newMessage;
}

// Get all messages
function getMessages() {
  return loadMessages();
}

module.exports = {
  addMessage,
  getMessages,
};

