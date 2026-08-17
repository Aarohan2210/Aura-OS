"use client";
import WorkspaceSwitcher from "./WorkspaceSwitcher";
import { useState } from "react";
import ChatMessage from "./ChatMessage";
import PromptBar from "./PromptBar";
import CommandCenter from "./CommandCenter";


type Message = {
  role: "user" | "assistant";
  message: string;
};


export default function ChatWindow() {


  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      message:
        "Hello Aarohan. I am Aura. What would you like me to accomplish today?",
    },
  ]);



  async function sendMessage(text:string){


    if(!text.trim()) return;


    setMessages((prev)=>[
      ...prev,
      {
        role:"user",
        message:text
      },
      {
        role:"assistant",
        message:"Thinking..."
      }
    ]);



    try{


      const response = await fetch("/api/ai",{

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({
          message:text
        })

      });



      const data = await response.json();



      setMessages((prev)=>{

        const updated=[...prev];

        updated[updated.length-1]={
          role:"assistant",
          message:data.reply
        };

        return updated;

      });



    }catch(error){


      setMessages((prev)=>{

        const updated=[...prev];

        updated[updated.length-1]={
          role:"assistant",
          message:"Aura connection error."
        };

        return updated;

      });


    }


  }



  return (

    <><WorkspaceSwitcher />
<BusinessProfile />
      <CommandCenter
        onAction={sendMessage}
      />


      <div className="mt-10 space-y-4">

        {
          messages.map((msg,index)=>(

            <ChatMessage
              key={index}
              role={msg.role}
              message={msg.message}
            />

          ))
        }


      </div>


      <PromptBar
        onSend={sendMessage}
      />


    </>

  );

}import BusinessProfile from "./BusinessProfile";