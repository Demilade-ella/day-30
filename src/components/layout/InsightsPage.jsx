import React from 'react';

const InsightsPage = ({ entries }) => {
  const analyzeVibe = () => {
    if (entries.length === 0) return "No data yet. Start journaling!";
    
    const text = entries.map(e => e.text.toLowerCase()).join(' ');
    if (text.includes('work') || text.includes('busy')) return "You've mentioned work often. Consider a break soon.";
    if (text.includes('happy') || text.includes('great')) return "Your positive energy is peaking this week!";
    return "You're maintaining a steady, balanced emotional state.";
  };

  return (
    <div className="insights-card animate-in">
      <h3>AI Emotional Insight</h3>
      <div className="vibe-report">
        <p>{analyzeVibe()}</p>
      </div>
      <div className="stats">
        <div className="stat-box">
          <span>{entries.length}</span>
          <label>Entries</label>
        </div>
      </div>
    </div>
  );
};

export default InsightsPage;