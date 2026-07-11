export async function AnalyticsCard(){
    await new Promise((resolver) => setTimeout(resolver,10000));
    const data = {revenue: "$45,230"};

    return (
        <div style={{ padding: "20px", background: "#fff", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3>Total Revenue</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>{data.revenue}</p>
        </div>
    );
}

export function AnalyticsSkeleton() {
    return (
        <div style={{ padding: "20px", background: "#eee", borderRadius: "8px" }}>
            <div style={{ height: "20px", width: "60%", background: "#ddd", marginBottom: "10px" }}></div>
            <div style={{ height: "30px", width: "40%", background: "#ddd" }}></div>
        </div>
    );
}
