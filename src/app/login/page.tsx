"use client";

import { useActionState } from "react";
import { login } from "../actions/auth";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, null);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#fde047', // bright yellow
      fontFamily: '"Courier New", Courier, monospace',
      padding: '1rem'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        padding: '3rem',
        border: '4px solid #000000',
        boxShadow: '12px 12px 0px 0px #000000',
        width: '100%',
        maxWidth: '450px'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '900',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          color: '#000000',
          textAlign: 'center',
          letterSpacing: '-1px'
        }}>SIGN IN.</h1>
        
        {state?.error && (
          <div style={{
            backgroundColor: '#ef4444', // bright red
            color: '#ffffff',
            padding: '1rem',
            border: '4px solid #000000',
            marginBottom: '1.5rem',
            fontSize: '1rem',
            fontWeight: 'bold',
            textTransform: 'uppercase'
          }}>
            ERROR: {state.error}
          </div>
        )}

        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label htmlFor="email" style={{ 
              display: 'block', 
              fontSize: '1.25rem', 
              fontWeight: 'bold', 
              color: '#000000', 
              marginBottom: '0.5rem',
              textTransform: 'uppercase'
            }}>EMAIL</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              defaultValue="admin@example.com"
              style={{
                width: '100%',
                padding: '1rem',
                border: '4px solid #000000',
                fontSize: '1.25rem',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
                backgroundColor: '#ffffff'
              }}
            />
          </div>
          <div>
            <label htmlFor="password" style={{ 
              display: 'block', 
              fontSize: '1.25rem', 
              fontWeight: 'bold', 
              color: '#000000', 
              marginBottom: '0.5rem',
              textTransform: 'uppercase'
            }}>PASSWORD</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required 
              defaultValue="password123"
              style={{
                width: '100%',
                padding: '1rem',
                border: '4px solid #000000',
                fontSize: '1.25rem',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
                backgroundColor: '#ffffff'
              }}
            />
          </div>
          <button 
            type="submit" 
            disabled={isPending}
            style={{
              marginTop: '1rem',
              width: '100%',
              backgroundColor: isPending ? '#9ca3af' : '#ec4899', // pink when active
              color: '#ffffff',
              padding: '1rem',
              border: '4px solid #000000',
              fontSize: '1.5rem',
              fontWeight: '900',
              textTransform: 'uppercase',
              cursor: isPending ? 'not-allowed' : 'pointer',
              boxShadow: isPending ? 'none' : '6px 6px 0px 0px #000000',
              transform: isPending ? 'translate(6px, 6px)' : 'none',
              transition: 'all 0.1s ease-in-out'
            }}
          >
            {isPending ? 'PROCESSING...' : 'ENTER'}
          </button>
        </form>
      </div>
    </div>
  );
}
