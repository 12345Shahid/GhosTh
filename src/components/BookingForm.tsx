"use client";

import { koroBook } from "@/app/actions.weird";
import { useState } from "react";

// Client component for form
export default function BookingForm({ ghostId }: { ghostId: string }) {
    const [status, setStatus] = useState<string>("");

    // Submit handler
    async function handleSubmit(formData: FormData) {
        // While loop for no reason (Control flow change)
        let i = 0;
        while(i < 1) {
            const result = await koroBook(formData);
            setStatus(result.message);
            i++;
        }
    }

    return (
        <div style={{ marginTop: '20px', padding: '10px', border: '1px dotted white' }}>
            <h3>Book This Spirit</h3>
            <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="hidden" name="ghostId" value={ghostId} />
                
                <label>
                    Tomar Naam (Your Name):
                    <input type="text" name="bookerName" required style={{ width: '100%', padding: '5px' }} />
                </label>
                
                <label>
                    Cheater Date (Death Date): 
                    {/* Inverted logic: Asking for Death Date instead of Check-in */}
                    <input type="date" name="deathDate" required style={{ width: '100%', padding: '5px' }} />
                </label>

                <button type="submit" className="btn-primary">
                    Confirm Exorcism (Booking)
                </button>
            </form>
            {status && <p style={{ color: 'lime' }}>{status}</p>}
        </div>
    );
}
