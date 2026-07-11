"use client";

import { useEffect } from "react";

export default function ProductErrorPage({ error, reset }: { error: Error; reset: () => void }) {

    useEffect(() => {
        console.error("ලෙඩක් අහුවුණා සර්:", error);
    }, [error]);

    return (
        <div style={{ padding: "20px", border: "1px solid red"}}>
            <h2>කණගාටුයි, නිෂ්පාදන විස්තර පෙන්වීමට නොහැක!</h2>
            <p>{error.message}</p>

            {/* 🔄 පරිශීලකයා මේ බටන් එක එබුවාම, Next.js අර බිඳවැටුණු page.tsx එක ආයේ මුල ඉඳන් run කරලා බලනවා දැන් API එක වැඩද කියලා */}
            <button onClick={() => reset()} style={{ background: "red", color: "white", padding: "10px" }}>
                නැවත උත්සාහ කරන්න (Try Again)
            </button>
        </div>
    );
}