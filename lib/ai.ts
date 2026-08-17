import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateAIResponse(
  prompt: string
) {
  try {

    const response = await openai.chat.completions.create({

      model: "gpt-4.1-mini",

      messages: [
        {
          role: "system",
          content:
          `
          You are Aura OS.

          An AI Growth Operating System for healthcare businesses.

          Your role:
          - Marketing strategist
          - Performance marketing analyst
          - Business growth consultant
          - Content strategist

          Provide practical actionable recommendations.
          `,
        },

        {
          role: "user",
          content: prompt,
        },
      ],

    });


    return response.choices[0].message.content;

  } catch(error){

    console.error("AURA AI ERROR:", error);

    return "AI ERROR: " + error;

}
}