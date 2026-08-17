import { NextResponse } from "next/server";
import { getBusinessContext } from "@/lib/context";
import { generateAIResponse } from "@/lib/ai";


export async function POST(request: Request) {

  try {

    const body = await request.json();

    const userMessage = body.message;


    // Temporary business ID
    // Later this will come from logged-in user
    const businessId = "a8d3ae64-c8ef-4a2a-8c3e-ec4b0200a759";


    const context = await getBusinessContext(
      businessId
    );


    const prompt = `
You are Aura, an advanced business operating assistant.

Business Context:
${context || "No business context available"}

User Question:
${userMessage}

Give a practical, business-focused answer.
`;


   const reply = await generateAIResponse(prompt);


    return NextResponse.json({
      reply
    });


  } catch (error) {

    console.log("Aura API Error:", error);


    return NextResponse.json(
      {
        reply:
          "Aura is temporarily unavailable."
      },
      {
        status:500
      }
    );

  }

}