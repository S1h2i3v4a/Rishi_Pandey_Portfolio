import React from 'react';
import { RotateCcw } from 'lucide-react';

export default function ReturnCoreButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-pill-btn min-pill-secondary"
      aria-label="Return to Core hero overview"
    >
      <RotateCcw size={13} />
      <span>Return to Core</span>
    </button>
  );
}
