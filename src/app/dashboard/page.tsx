import { logout } from "../actions/auth";

export default function Dashboard() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#22d3ee', // bright cyan
      fontFamily: '"Courier New", Courier, monospace',
      padding: '2rem'
    }}>
      <main style={{ 
        backgroundColor: '#ffffff',
        border: '4px solid #000000',
        boxShadow: '16px 16px 0px 0px #000000',
        padding: '3rem',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '4px solid #000000', paddingBottom: '2rem', marginBottom: '2rem' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: '900', 
            textTransform: 'uppercase',
            margin: '0',
            letterSpacing: '-2px'
          }}>DASHBOARD.</h1>
          <form action={logout}>
            <button style={{
              backgroundColor: '#000000',
              color: '#ffffff',
              padding: '1rem 2rem',
              border: '4px solid #000000',
              cursor: 'pointer',
              fontWeight: '900',
              fontSize: '1.25rem',
              textTransform: 'uppercase',
              boxShadow: '4px 4px 0px 0px #fde047', // yellow shadow
              transition: 'all 0.1s'
            }}>
              ESCAPE
            </button>
          </form>
        </div>
        
        <div style={{
          backgroundColor: '#fde047',
          border: '4px solid #000000',
          padding: '2rem',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          lineHeight: '1.5'
        }}>
          <p style={{ margin: '0 0 1rem 0' }}>WELCOME TO THE ZONE.</p>
          <p style={{ margin: '0' }}>THIS IS A PLACEHOLDER FOR THE DASHBOARD. REPLACE THIS CONTENT WITH YOUR DATA.</p>
        </div>
      </main>
    </div>
  );
}
