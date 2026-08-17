"use client";

type Action = {
  title: string;
  prompt: string;
};


const actions: Action[] = [

  {
    title: "Create Marketing Plan",
    prompt:
      "Create a 30 day marketing growth plan for my business"
  },

  {
    title: "Generate Content Calendar",
    prompt:
      "Create a monthly social media content calendar"
  },

  {
    title: "Analyze Growth",
    prompt:
      "Analyze my business growth opportunities"
  },

  {
    title: "Create SOP",
    prompt:
      "Create operational SOPs for my business"
  }

];


export default function CommandCenter({

onAction

}: {

onAction:(prompt:string)=>void

}) {


return (

<div className="grid grid-cols-2 gap-4 mt-8">


{actions.map((action)=>(

<button

key={action.title}

onClick={()=>onAction(action.prompt)}

className="
rounded-xl
border
border-zinc-800
bg-zinc-900
p-5
text-left
hover:bg-zinc-800
"

>

<h3 className="font-semibold">

{action.title}

</h3>

<p className="text-sm text-zinc-400 mt-2">

Click to generate

</p>


</button>


))}


</div>

)

}