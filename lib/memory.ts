import { supabase } from "./supabase";


export async function createBusinessMemory(
  businessId: string,
  content: string
) {

  const { data, error } = await supabase
    .from("ai_memory")
    .insert({
      business_id: businessId,
      memory_type: "business_profile",
      content: content
    })
    .select();


  if (error) {
    console.log("Memory Error:", error);
    return null;
  }


  return data;

}