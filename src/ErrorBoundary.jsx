import React, { useState, useEffect } from 'react';

function ErrorBoundary({ children }) {
  const [error, setError] = useState(null);

  useEffect(() => {
    setError(null);
  }, [children]);

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Something went wrong.</h1>
        <p>{error.message}</p>
      </div>
    );
  }

  try {
    return children;
  } catch (err) {
    setError(err);
    return null;
  }
}

export default ErrorBoundary;
