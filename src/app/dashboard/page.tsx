import Link from "next/link";

export default function Dashboard(){
    return (
        <>
            <div style={{ padding: "20px", background: "#f8fafc", borderRadius: "8px" }}>
                <h2>Welcome Back to Dashboard!</h2>
                <p>Click the product below to view details via Intercepted Modal Routing:</p>

                {/* 🚀 සාමාන්‍ය Link එකක්. හැබැයි Next.js මේක මඟදී Intercept කරයි */}
                <Link
                    href="/dashboard/product-details"
                    style={{ display: "inline-block", padding: "10px 20px", background: "#0070f3", color: "white", borderRadius: "5px", textDecoration: "none" }}
                >
                    📦 View Premium Product Details
                </Link>
            </div>
        </>
    )
}