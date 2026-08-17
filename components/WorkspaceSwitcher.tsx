"use client";

import { useState } from "react";


const workspaces = [

{
name:"Aarohan Personal",
type:"personal",
icon:"🧠"
},

{
name:"DOCTOG Scrubs",
type:"business",
icon:"👕"
},

{
name:"DOPEI",
type:"business",
icon:"🏥"
},

{
name:"Yellow Light Store",
type:"business",
icon:"👓"
}

];


export default function WorkspaceSwitcher(){

const [current,setCurrent]=useState(
"DOCTOG Scrubs"
);


return (

<div
className="
rounded-2xl
border
border-zinc-800
bg-zinc-900
p-5
mt-8
"
>


<p className="text-sm text-zinc-400">
Current Workspace
</p>


<h2 className="text-xl font-bold mt-2">
{current}
</h2>


<div className="mt-5 space-y-2">


{
workspaces.map((workspace)=>(

<button

key={workspace.name}

onClick={()=>setCurrent(workspace.name)}

className="
w-full
rounded-lg
border
border-zinc-800
p-3
text-left
hover:bg-zinc-800
"

>

{workspace.icon}

{" "}

{workspace.name}


</button>

))
}


</div>


</div>

)

}