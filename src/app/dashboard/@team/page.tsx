async function getTeamData() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return ["Gihan Viraj", "Amila Perera", "Nimal Silva"];
}

export default async function TeamPage() {
    const members = await getTeamData();

    return (
        <div style={{ padding: "20px", border: "1px solid #ff007f", borderRadius: "8px", backgroundColor: "#fff0f5" }}>
            <h3>👥 Active Team Members</h3>
            <ul>
                {members.map((member, index) => (
                    <li key={index}>{member}</li>
                ))}
            </ul>
        </div>
    );
}