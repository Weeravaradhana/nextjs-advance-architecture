async function getAnalyticsData(){
    await new Promise((resolver) => setTimeout(resolver,4000));
    return {revenue: "$15,240", growth: "+12%"};
}

export default async function AnalyticsPage() {
    const data = await getAnalyticsData();

    return (
        <div style={{ padding: "20px", border: "1px solid #0070f3", borderRadius: "8px", backgroundColor: "#f0f8ff" }}>
            <h3>📊 Sales Analytics</h3>
            <p>Total Revenue: <strong>{data.revenue}</strong></p>
            <p>Monthly Growth: <span style={{ color: "green" }}>{data.growth}</span></p>
        </div>
    );
}