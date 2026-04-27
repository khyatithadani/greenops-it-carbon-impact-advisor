import React from 'react';
import './TopOpportunities.css';

// Helper function to format action type display
const formatActionType = (actionType) => {
  if (!actionType) return 'Unknown Action';
  
  return actionType
    .replace(/_/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
};

export default function TopOpportunities({ opportunitiesData, loading, error }) {
  if (loading) {
    return (
      <div className="top-opportunities">
        <h3 className="opportunities-title">Actionable Summaries</h3>
        <div className="loading">Loading opportunities...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="top-opportunities">
        <h3 className="opportunities-title">Actionable Summaries</h3>
        <div className="error">Error loading opportunities: {error}</div>
      </div>
    );
  }

  if (!opportunitiesData || opportunitiesData.length === 0) {
    return (
      <div className="top-opportunities">
        <h3 className="opportunities-title">Actionable Summaries</h3>
        <div className="no-data">No actionable summaries available</div>
      </div>
    );
  }

  return (
    <div className="top-opportunities">
      <h3 className="opportunities-title">Actionable Summaries</h3>
      <div className="opportunities-list">
        {opportunitiesData.map((opportunity, index) => {
          const sourceNumber = typeof opportunity.source_number === 'object'
            ? opportunity.source_number.display_value
            : opportunity.source_number;
          
          const greenActionType = typeof opportunity.green_action_type === 'object'
            ? opportunity.green_action_type.display_value
            : opportunity.green_action_type;
          
          const netCarbon = typeof opportunity.net_carbon_kg === 'object'
            ? parseFloat(opportunity.net_carbon_kg.display_value) || 0
            : parseFloat(opportunity.net_carbon_kg) || 0;
          
          const aiInsight = typeof opportunity.ai_insight === 'object'
            ? opportunity.ai_insight.display_value
            : opportunity.ai_insight;
          
          const isPositive = netCarbon >= 0;
          
          return (
            <div key={index} className="opportunity-item">
              <div className="opportunity-header">
                <div className="source-info">
                  <span className="source-number">{sourceNumber || 'N/A'}</span>
                  <span className="action-type">{formatActionType(greenActionType)}</span>
                </div>
                <div className={`carbon-impact ${isPositive ? 'positive' : 'negative'}`}>
                  <span className="impact-value">
                    {isPositive ? '+' : ''}{netCarbon.toFixed(1)} kg
                  </span>
                </div>
              </div>
              
              {aiInsight && (
                <div className="ai-insight">
                  <div className="insight-label">🤖 AI Insight:</div>
                  <div className="insight-text">{aiInsight}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}