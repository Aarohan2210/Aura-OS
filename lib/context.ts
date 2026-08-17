import { supabase } from "./supabase";


export async function getBusinessContext(
businessId:string
){

const {data,error}=await supabase
.from("ai_memory")
.select("*")
.eq("business_id",businessId);


if(error){

console.log("Context Error:",error);
return null;

}


const context = data
.map((item)=>item.content)
.join("\n");


return context;

}