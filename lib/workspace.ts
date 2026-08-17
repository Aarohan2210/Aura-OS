import { supabase } from "./supabase";


export async function getWorkspaceBusiness(
workspaceId:string
){

const {data,error}=await supabase
.from("businesses")
.select("*")
.eq("workspace_id",workspaceId)
.single();


if(error){

console.log(
"Workspace Business Error:",
error
);

return null;

}


return data;

}