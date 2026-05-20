import { genai, DEFAULT_MODEL } from '../src/client.js';

const chat = genai.chats.create({ model: DEFAULT_MODEL });

const turn1 = await chat.sendMessage({
  message: 'I have a black cat named Pumpkin and a beagle named Pickle. Remember them.',
});
console.log('Turn 1:', turn1.text, '\n');

const turn2 = await chat.sendMessage({
  message: 'Suggest a single funny photo caption that mentions both of my pets by name.',
});
console.log('Turn 2:', turn2.text, '\n');

const turn3 = await chat.sendMessage({
  message: 'Which of my pets is the dog?',
});
console.log('Turn 3:', turn3.text, '\n');

console.log('--- Full history ---');
const history = await chat.getHistory();
for (const message of history) {
  const text = message.parts?.map((p) => p.text).filter(Boolean).join('') ?? '';
  console.log(`[${message.role}] ${text}`);
}
