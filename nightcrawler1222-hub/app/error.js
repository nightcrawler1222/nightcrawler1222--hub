'use client';

export default function Error({ error }) {
  return (
    <div style={{
      padding: '60px',
      textAlign: 'center',
      color: 'white'
    }}>
      <h2>Error</h2>
      <p>{error.message}</p>
      <button onClick={() => window.location.reload()}>
        Try Again
      </button>
    </div>
  );
}