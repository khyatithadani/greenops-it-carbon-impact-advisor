import React from 'react';
import './TrendChart.css';

export default function TrendChart({ trendData }) {
  if (!trendData || trendData.length === 0) {
    return (
      <div className="trend-chart">
        <h2 className="chart-title">6-Month Carbon Impact Trend (Estimated)</h2>
        <div className="no-data">No trend data available</div>
      </div>
    );
  }

  // Find max value for scaling
  const maxValue = Math.max(
    ...trendData.flatMap(d => [d.savedKg, d.spentKg])
  );
  const chartScale = maxValue > 0 ? maxValue * 1.1 : 100; // Add 10% padding

  return (
    <div className="trend-chart">
      <h2 className="chart-title">6-Month Carbon Impact Trend (Estimated)</h2>
      
      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-color saved"></span>
          <span>Est. CO₂ Saved</span>
        </div>
        <div className="legend-item">
          <span className="legend-color spent"></span>
          <span>Est. CO₂ Spent</span>
        </div>
      </div>
      
      <div className="chart-container">
        <div className="chart-bars">
          {trendData.map((data, index) => (
            <div key={index} className="month-bar-group">
              <div className="bars">
                <div 
                  className="bar saved"
                  style={{ 
                    height: `${(data.savedKg / chartScale) * 100}%`,
                    minHeight: data.savedKg > 0 ? '4px' : '0'
                  }}
                  title={`Saved: ${data.savedKg.toFixed(1)} kg CO₂`}
                >
                  {data.savedKg > 0 && (
                    <span className="bar-value">{data.savedKg.toFixed(1)}</span>
                  )}
                </div>
                <div 
                  className="bar spent"
                  style={{ 
                    height: `${(data.spentKg / chartScale) * 100}%`,
                    minHeight: data.spentKg > 0 ? '4px' : '0'
                  }}
                  title={`Spent: ${data.spentKg.toFixed(1)} kg CO₂`}
                >
                  {data.spentKg > 0 && (
                    <span className="bar-value">{data.spentKg.toFixed(1)}</span>
                  )}
                </div>
              </div>
              <div className="month-label">{data.label}</div>
            </div>
          ))}
        </div>
        
        <div className="y-axis-labels">
          <span className="y-label">{chartScale.toFixed(0)}</span>
          <span className="y-label">{(chartScale * 0.75).toFixed(0)}</span>
          <span className="y-label">{(chartScale * 0.5).toFixed(0)}</span>
          <span className="y-label">{(chartScale * 0.25).toFixed(0)}</span>
          <span className="y-label">0</span>
        </div>
      </div>
      
      <div className="chart-footer">
        <p className="chart-subtitle">kg CO₂ equivalent per month</p>
      </div>
    </div>
  );
}