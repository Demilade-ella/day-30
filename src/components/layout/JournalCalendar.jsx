import React from 'react';

const JournalCalendar = ({ entries }) => {
  // Grouping entries by date for easy lookup
  const entryMap = entries.reduce((acc, entry) => {
    acc[entry.date] = entry;
    return acc;
  }, {});

  // Generate the last 14 days for the view
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toLocaleDateString();
  }).reverse();

  return (
    <div className="calendar-card animate-in">
      <h3>Your Vibe History</h3>
      <p className="subtitle">The last 14 days of your journey</p>
      
      <div className="mood-grid">
        {days.map(date => {
          const entry = entryMap[date];
          return (
            <div key={date} className="day-column">
              <div 
                className={`mood-dot ${entry ? 'filled' : 'empty'}`}
                style={entry ? { backgroundColor: entry.color } : {}}
                title={entry ? `${entry.mood}: ${entry.text}` : 'No entry'}
              >
                {entry && <span className="dot-emoji">{entry.emoji}</span>}
              </div>
              <span className="date-label">{date.split('/')[1]}/{date.split('/')[0]}</span>
            </div>
          );
        })}
      </div>

      <div className="entry-list">
        <h4>Recent Notes</h4>
        {entries.length === 0 ? (
          <p className="empty-state">No stories told yet...</p>
        ) : (
          entries.slice(0, 3).map(e => (
            <div key={e.id} className="history-item">
              <span className="history-emoji">{e.emoji}</span>
              <div className="history-text">
                <strong>{e.mood}</strong> — {e.date}
                <p>{e.text}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JournalCalendar;