import React from 'react';
import { Spinner } from 'react-bootstrap';

function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-spinner">
      <Spinner animation="border" role="status" />
      <p className="mt-3 text-muted">{message}</p>
    </div>
  );
}

export default LoadingSpinner;