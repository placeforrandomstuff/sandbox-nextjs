import { logout } from "../actions/auth";

export default function Dashboard() {
  return (
    <main style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Dashboard</h1>
        <form action={logout}>
          <button style={{
            backgroundColor: '#ef4444',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            Log out
          </button>
        </form>
      </div>
      <p style={{ marginTop: '1rem', color: '#4b5563' }}>This is a placeholder for the dashboard.</p>
    </main>
  );
}
