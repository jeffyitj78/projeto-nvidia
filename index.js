import OpenAI from "openai";
import "dotenv/config"; 

if (!process.env.NVIDIA_API_KEY || process.env.NVIDIA_API_KEY.includes("substitua")) {
  console.error("Erro: Você esqueceu de colocar sua chave real no arquivo .env!");
  process.exit(1);
}

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY, 
  baseURL: "https://nvidia.com",
});

async function chamarNvidia() {
  try {
    console.log("Enviando pergunta para a NVIDIA...");
    
    const completion = await openai.chat.completions.create({
      model: "meta/llama-3.1-405b-instruct",
      messages: [
        { role: "system", content: "Você é um assistente de programação útil." },
        { role: "user", content: "Olá! Confirme se a conexão com o Node.js funcionou com sucesso." }
      ],
      temperature: 0.5,
      max_tokens: 1024,
    });

    console.log("\n--- Resposta da IA ---");
    console.log(completion.choices.message.content);
    console.log("----------------------");

  } catch (error) {
    console.error("Erro ao conectar na API da NVIDIA:", error.message);
  }
}

chamarNvidia();
