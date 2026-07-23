require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

async function listModels() {
  const models = await client.models.list();

  models.data.forEach(model => {
    console.log(model.id);
  });
}

listModels().catch(console.error);