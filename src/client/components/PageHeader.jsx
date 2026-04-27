import React from 'react';
import './PageHeader.css';

export default function PageHeader({ hasReachedThreshold }) {
  return (
    <div className="page-header">
      <div className="header-content">
        <h1 className="main-title">🌱 IT Carbon HQ</h1>
        <p className="subtitle">Operational Sustainability Intelligence</p>
        <p className="disclaimer">
          Heuristic estimates using EPA 0.386 kg/kWh and DEFRA 0.21 kg/km. Not a certified carbon audit.
        </p>
      </div>
      
      {hasReachedThreshold && (
        <div className="warning-banner">
          📊 Summary Mode Active — Monthly threshold reached. See Top Opportunities below.
        </div>
      )}
    </div>
  );
}