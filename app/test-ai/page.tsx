"use client";

import { useState } from "react";


export default function TestAI(){

const [prompt,setPrompt]=useState("");
const [response,setResponse]=useState("");
const [loading,setLoading]=useState(false);


async function askAura(){

setLoading(true);

const res = await fetch("/api/ai",{
method:"POST",
headers:{
"Content-Type":"application/json",
},
body:JSON.stringify({
prompt
}),
});


const data = await res.json();

setResponse(data.response);

setLoading(false);

}


return (

<div style={{
padding:"40px"
}}>

<h1>
Aura OS AI Test
</h1>


<textarea

placeholder="Ask Aura anything..."

value={prompt}

onChange={(e)=>setPrompt(e.target.value)}

style={{
width:"500px",
height:"150px",
padding:"10px"
}}

/>


<br/><br/>


<button onClick={askAura}>

{
loading 
?
"Thinking..."
:
"Ask Aura"
}

</button>


<h2>
Response:
</h2>


<p>
{response}
</p>


</div>

)

}