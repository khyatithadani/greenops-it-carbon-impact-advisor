import React, { useMemo } from 'react';
import './StatCards.css';

export default function StatCards({ monthlyData }) {
  const stats = useMemo(() => {
    if (!monthlyData || monthlyData.length === 0) {
      return {
        totalSaved: 0,
        totalSpent: 0,
        treesEquiv: 0,
        greenActions: 0
      };
    }

    let totalSaved = 0;
    let totalSpent = 0;
    let greenActions = 0;

    monthlyData.forEach(record => {
      const savedKg = typeof record.carbon_saved_kg === 'object'
        ? parseFloat(record.carbon_saved_kg.display_value) || 0
        : parseFloat(record.carbon_saved_kg) || 0;
        
      const spentKg = typeof record.carbon_spent_kg === 'object'
        ? parseFloat(record.carbon_spent_kg.display_value) || 0
        : parseFloat(record.carbon_spent_kg) || 0;

      totalSaved += savedKg;
      totalSpent += spentKg;
      
      if (savedKg > 0) {
        greenActions++;
      }
    });

    const netCarbon = totalSaved - totalSpent;
    const treesEquiv = Math.abs(netCarbon) / 22.6;

    return {
      totalSaved: totalSaved.toFixed(1),
      totalSpent: totalSpent.toFixed(1),
      treesEquiv: treesEquiv.toFixed(1),
      greenActions
    };
  }, [monthlyData]);

  return (
    <div className="stat-cards">
      <div className="stat-card green">
        <div className="stat-value">{stats.totalSaved}</div>
        <div className="stat-label">Est. CO₂ Saved</div>
        <div className="stat-unit">kg</div>
      </div>
      
      <div className="stat-card amber">
        <div className="stat-value">{stats.totalSpent}</div>
        <div className="stat-label">Est. CO₂ Spent</div>
        <div className="stat-unit">kg</div>
      </div>
      
      <div className="stat-card teal">
        <div className="stat-value">{stats.treesEquiv}</div>
        <div className="stat-label">Trees/Year Equiv</div>
        <div className="stat-sublabel">trees/yr CO₂ absorption equiv.</div>
      </div>
      
      <div className="stat-card blue">
        <div className="stat-value">{stats.greenActions}</div>
        <div className="stat-label">Green Actions</div>
        <div className="stat-unit">count</div>
      </div>
    </div>
  );
}