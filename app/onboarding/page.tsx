"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { createBusinessMemory } from "@/lib/memory";

export default function Onboarding() {

  const [business, setBusiness] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");
  const [goal, setGoal] = useState("");


  async function createBusiness() {

    const { data, error } = await supabase
      .from("businesses")
      .insert({
        business_name: business,
        industry: industry,
        location: location,
        goals: goal
      })
      .select();


    if (error) {

      console.log("SUPABASE ERROR:", error);
      alert(error.message);
      return;

    }


    const businessId = data[0].id;


    await createBusinessMemory(
      businessId,
      `
      Business Name: ${business}
      Industry: ${industry}
      Location: ${location}
      Main Goal: ${goal}
      `
    );


    alert("Business Created + Aura Memory Created!");

    console.log(data);

  }


  return (

    <div style={{ padding: "40px" }}>

      <h1>
        Create Aura Business Brain
      </h1>


      <input
        placeholder="Business Name"
        value={business}
        onChange={(e) => setBusiness(e.target.value)}
      />


      <br /><br />


      <input
        placeholder="Industry"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
      />


      <br /><br />


      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />


      <br /><br />


      <input
        placeholder="Main Goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />


      <br /><br />


      <button onClick={createBusiness}>
        Create Business Brain
      </button>


    </div>

  );

}