import React from 'react';
import './TeamLeaderboard.css';

export default function TeamLeaderboard({ leaderboardData, loading, error }) {
  if (loading) {
    return (
      <div className="team-leaderboard">
        <h3 className="leaderboard-title">Team Carbon Leaderboard</h3>
        <div className="loading">Loading teams...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="team-leaderboard">
        <h3 className="leaderboard-title">Team Carbon Leaderboard</h3>
        <div className="error">Error loading leaderboard: {error}</div>
      </div>
    );
  }

  if (!leaderboardData || leaderboardData.length === 0) {
    return (
      <div className="team-leaderboard">
        <h3 className="leaderboard-title">Team Carbon Leaderboard</h3>
        <div className="no-data">No team data available</div>
      </div>
    );
  }

  return (
    <div className="team-leaderboard">
      <h3 className="leaderboard-title">Team Carbon Leaderboard</h3>
      <div className="leaderboard-list">
        {leaderboardData.map((team, index) => {
          const isPositive = team.totalNetCarbon >= 0;
          const rankClass = index === 0 ? 'first' : index === 1 ? 'second' : index === 2 ? 'third' : '';
          
          return (
            <div key={team.group} className={`leaderboard-item ${rankClass}`}>
              <div className="rank-badge">
                {index === 0 && '🥇'}
                {index === 1 && '🥈'} 
                {index === 2 && '🥉'}
                {index > 2 && `#${index + 1}`}
              </div>
              
              <div className="team-info">
                <div className="team-name">{team.group}</div>
                <div className="team-stats">
                  <span className="record-count">{team.recordCount} records</span>
                </div>
              </div>
              
              <div className={`carbon-value ${isPositive ? 'positive' : 'negative'}`}>
                <span className="value">{Math.abs(team.totalNetCarbon).toFixed(1)}</span>
                <span className="unit">kg CO₂</span>
                <span className="direction">{isPositive ? 'saved' : 'spent'}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}