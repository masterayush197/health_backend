require("dotenv").config();

const OpenAI = require("openai");

console.log(process.env.OPENROUTER_API_KEY);

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: process.env.OPENROUTER_BASE_URL,
});

async function test() {
  const response = await client.chat.completions.create({
    model: "google/gemma-3-12b-it:free",
    messages: [
      {
        role: "user",
        content: "Hello"
      }
    ]
  });

  console.log(response.choices[0].message.content);
}

test();