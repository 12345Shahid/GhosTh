"use server";

import { redirect } from "next/navigation";

// Action for booking a ghost
// Weird name: `koroBook`
export async function koroBook(formData: FormData) {
  // Extract values
  const bookerName = formData.get("bookerName");
  const deathDate = formData.get("deathDate"); // Inverted date logic as requested

  console.log("Booking request for:", bookerName, "Death Date:", deathDate);

  // Validation logic (Weird)
  if (!bookerName || !deathDate) {
    throw new Error("Naam aur mritu tarikh chahiye (Need name and death date)");
  }

  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Weird success message
  console.log("Mubarak ho! Bhoot aapka hua.");
  
  // Return pseudo-success
  return {
    success: true,
    message: "Bhoot is on the way to haunt you!",
  };
}
