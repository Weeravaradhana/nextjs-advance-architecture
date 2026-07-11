import Link from "next/link";

export default function FullProductPage() {
    return (
        <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
            <h1>📄 [Full Page View]</h1>
            <hr />
            <h2 style={{ fontSize: "2rem", marginTop: "20px" }}>Wireless Mechanical Keyboard</h2>
            <p style={{ fontSize: "1.2rem" }}>Price: $129.99</p>
            <p>You are seeing this full page because you either refreshed the browser or navigated to this URL directly.</p>
            <br />
            <Link href="/dashboard" style={{ color: "#0070f3" }}>⬅️ Back to Dashboard</Link>
        </div>
    );
}