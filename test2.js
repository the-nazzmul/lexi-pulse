const { Chat } = require('@ai-sdk/react');
const chat = new Chat({});
console.log(Object.keys(chat));
console.log(typeof chat.append, typeof chat.sendMessage);
