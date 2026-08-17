"use client";

import { useEffect, useState } from "react";
import { useWorkspace } from "./context/WorkspaceContext";
import { getWorkspaceBusiness } from "@/lib/workspace";


export default function BusinessProfile(){

const {
workspace
}=useWorkspace();


const [business,setBusiness]=useState<any>(null);



useEffect(()=>{


async function loadBusiness(){


if(workspace.type==="business"){

const data =
await getWorkspaceBusiness(
workspace.id
);


setBusiness(data);


}


}


loadBusiness();


},[workspace]);



return (

<div

className="
rounded-2xl
border
border-zinc-800
bg-zinc-900
p-6
mt-8
"

>


<h2 className="text-xl font-bold">

{
business?.business_name ||
workspace.name
}

</h2>



<p className="text-zinc-400 mt-2">

{
business?.industry ||
"Business Workspace"
}

</p>



<p className="text-zinc-400">

{
business?.location ||
"Location not added"
}

</p>



<div className="mt-5">


<p className="font-semibold">
🎯 Main Goal
</p>


<p className="text-zinc-400 mt-1">

{
business?.goals ||
"Growth goals not added"
}

</p>


</div>


<div className="mt-5">

<p className="font-semibold">
Aura Status
</p>


<p className="text-green-400 mt-1">

🟢 Connected to Workspace

</p>


</div>



</div>

)

}