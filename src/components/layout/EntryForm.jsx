import React, { useState } from 'react';

const moods = [
  { label: 'Radiant', emoji: '✨', color: '#ff6e06' },
  { label: 'Calm', emoji: '🌊', color: '#00d2ff' },
  { label: 'Tired', emoji: '💤', color: '#a29bfe' },
  { label: 'Gloomy', emoji: '☁️', color: '#636e72' }
];

const EntryForm = ({ onSave }) => {
  const [text, setText] = useState('');
  const [activeMood, setActiveMood] = useState(moods[0]);

  const handleSubmit = () => {
    if (!text) return;
    onSave({
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      text,
      mood: activeMood.label,
      emoji: activeMood.emoji,
      color: activeMood.color
    });
  };

  return (
    <div className="entry-card animate-in">
      <h2>How are you feeling?</h2>
      <div className="mood-selector">
        {moods.map((m) => (
          <button 
            key={m.label}
            className={`mood-btn ${activeMood.label === m.label ? 'active' : ''}`}
            onClick={() => setActiveMood(m)}
            style={{ '--mood-color': m.color }}
          >
            <span className="emoji">{m.emoji}</span>
            <span className="label">{m.label}</span>
          </button>
        ))}
      </div>
      <textarea 
        placeholder="Write your thoughts..." 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="save-entry-btn" onClick={handleSubmit}>Save Entry</button>
    </div>
  );
};

export default EntryForm;