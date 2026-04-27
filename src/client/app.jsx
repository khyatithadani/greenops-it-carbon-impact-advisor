import React, { useEffect, useState, useMemo } from 'react';
import { CarbonLogService } from './services/CarbonLogService.js';
import PageHeader from './components/PageHeader.jsx';
import StatCards from './components/StatCards.jsx';
import TrendChart from './components/TrendChart.jsx';
import TeamLeaderboard from './components/TeamLeaderboard.jsx';
import TopOpportunities from './components/TopOpportunities.jsx';
import './app.css';

export default function App() {
  const service = useMemo(() => new CarbonLogService(), []);
  const [monthlyData, setMonthlyData] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [opportunitiesData, setOpportunitiesData] = useState([]);
  const [hasReachedThreshold, setHasReachedThreshold] = useState(false);
  const [loading, setLoading] = useState(true);
  const [leaderboardLoading, setLeaderboardLoading] = useState(true);
  const [opportunitiesLoading, setOpportunitiesLoading] = useState(true);
  const [error, setError] = useState(null);
  const [leaderboardError, setLeaderboardError] = useState(null);
  const [opportunitiesError, setOpportunitiesError] = useState(null);

  // Get current month in YYYY-MM format
  const currentMonth = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }, []);

  useEffect(() => {
    const loadMainData = async () => {
      try {
        setLoading(true);
        
        // Load current month data for stat cards and threshold check
        const [currentData, trendData] = await Promise.all([
          service.getCurrentMonthData(currentMonth),
          service.getTrendData()
        ]);

        setMonthlyData(currentData);
        setTrendData(trendData);
        
        // Check if summary mode threshold is reached
        const thresholdReached = currentData.some(record => {
          const summaryMode = typeof record.summary_mode === 'object' 
            ? record.summary_mode.display_value 
            : record.summary_mode;
          return String(summaryMode).toLowerCase() === 'true';
        });
        setHasReachedThreshold(thresholdReached);
        
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Failed to load main carbon data:', err);
      } finally {
        setLoading(false);
      }
    };

    const loadLeaderboardData = async () => {
      try {
        setLeaderboardLoading(true);
        const data = await service.getTeamLeaderboard();
        setLeaderboardData(data);
        setLeaderboardError(null);
      } catch (err) {
        setLeaderboardError(err.message);
        console.error('Failed to load leaderboard data:', err);
      } finally {
        setLeaderboardLoading(false);
      }
    };

    const loadOpportunitiesData = async () => {
      try {
        setOpportunitiesLoading(true);
        const data = await service.getTopOpportunities();
        setOpportunitiesData(data);
        setOpportunitiesError(null);
      } catch (err) {
        setOpportunitiesError(err.message);
        console.error('Failed to load opportunities data:', err);
      } finally {
        setOpportunitiesLoading(false);
      }
    };

    // Load all data
    loadMainData();
    loadLeaderboardData();
    loadOpportunitiesData();
  }, [service, currentMonth]);

  if (loading) {
    return (
      <div className="carbon-hq loading">
        <div className="loading-spinner">Loading Carbon Intelligence...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="carbon-hq error">
        <div className="error-message">
          <h2>Unable to load carbon data</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="carbon-hq">
      <PageHeader hasReachedThreshold={hasReachedThreshold} />
      <StatCards monthlyData={monthlyData} />
      <TrendChart trendData={trendData} />
      
      {/* Two-column layout for leaderboard and opportunities */}
      <div className="bottom-section">
        <div className="left-column">
          <TeamLeaderboard 
            leaderboardData={leaderboardData}
            loading={leaderboardLoading}
            error={leaderboardError}
          />
        </div>
        <div className="right-column">
          <TopOpportunities 
            opportunitiesData={opportunitiesData}
            loading={opportunitiesLoading}
            error={opportunitiesError}
          />
        </div>
      </div>
    </div>
  );
}