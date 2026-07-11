"use client"
import {useRouter} from "next/navigation";


export default function ProductModelPage(){
    const router = useRouter();

    return (
        <div style={{
            position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
            background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000
        }}>
            <div style={{ background: "white", padding: "40px", borderRadius: "12px", width: "400px", boxShadow: "0 4px 20px rgba(0,0,0,0.15)", position: "relative" }}>
                <button
                    onClick={() => router.back()} // 👈 Modal එක වසන්න බ්‍රවුසර් එක Back කරනවා
                    style={{ position: "absolute", top: "10px", right: "10px", background: "none", border: "none", fontSize: "18px", cursor: "pointer" }}
                >
                    ❌
                </button>
                <h2 style={{ color: "#ff007f" }}>✨ [Intercepted Modal]</h2>
                <h3>Wireless Mechanical Keyboard hello s3</h3>
                <p>Price: $129.99</p>
                <p style={{ color: "#666" }}>This UI is rendered dynamically inside a modal without changing the background context!</p>
            </div>
        </div>
    );
}