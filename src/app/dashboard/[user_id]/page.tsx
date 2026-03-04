export default async function Dashboard({ params }: { params: { user_id: string } }) {
    const { user_id } = await params;
    return (
        <div>
            <h1>Dashboard</h1>
            <p>User ID: {user_id}</p>
        </div>
    );
} 