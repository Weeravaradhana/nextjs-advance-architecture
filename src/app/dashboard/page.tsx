import {Suspense} from "react";
import {AnalyticsCard, AnalyticsSkeleton, /*AnalyticsSkeleton*/} from "@/components/ui/anaylytics-cart";
import Link from "next/link";

export default function Dashboard(){
    return (
        <>
            <div style={{ padding: "20px", background: "#f8fafc", borderRadius: "8px", border:"1px solid red", display:"flex", flexDirection:"column", marginBottom:"20px"}}>
                <h2>Welcome Back to Dashboard!</h2>
                <p>Click the product below to view details via Intercepted Modal Routing:</p>
                <Link
                    href="/dashboard/product-details"
                    style={{ display: "inline-block", padding: "10px 20px", background: "#0070f3", color: "white", borderRadius: "5px", textDecoration: "none" }}
                >
                    📦 View Premium Product Details
                </Link>
            </div>

            <div>
                <h2>Main Dashboard Insights</h2>
                <p>This text loads instantly, it doesn&#39;t wait for the heavy analytics below!</p>

                <div style={{ marginTop: "20px" }}>
                    <Suspense fallback={<p>Loading....</p>}>
                      <AnalyticsCard/>
                  </Suspense>
                </div>
            </div>
            
        </>
    )
}