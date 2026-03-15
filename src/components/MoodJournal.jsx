import React, { useState, useEffect } from 'react';
import EntryForm from './layout/EntryForm';
import InsightsPage from './layout/InsightsPage';
import JournalCalendar from './layout/JournalCalendar';
import '../styles/MoodJournal.css';

const MoodJournal = () => {
  const [entries, setEntries] = useState([]);
  const [view, setView] = useState('form');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('vibe-journal');
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  const addEntry = (newEntry) => {
    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem('vibe-journal', JSON.stringify(updated));
    setView('history');
  };

  const clearAllData = () => {
    setEntries([]);
    localStorage.removeItem('vibe-journal');
    setShowDeleteConfirm(false);
    setView('form'); // Send them back to the start
  };

  return (
    <div className="journal-app">
      <nav className="journal-nav">
        <h1 onClick={() => setView('form')}>Vibe<span>Check</span></h1>
        <div className="nav-btns">
          <button onClick={() => setView('form')}>Write</button>
          <button onClick={() => setView('history')}>Calendar</button>
          <button onClick={() => setView('insights')}>Insights</button>
          <button className="danger-trigger" onClick={() => setShowDeleteConfirm(true)}>Reset</button>
        </div>
      </nav>

      <main className="journal-container">
        {view === 'form' && <EntryForm onSave={addEntry} />}
        {view === 'history' && <JournalCalendar entries={entries} />}
        {view === 'insights' && <InsightsPage entries={entries} />}
      </main>

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="confirm-card animate-in">
            <h3>Delete All Entries?</h3>
            <p>This action is permanent and cannot be undone. Your entire vibe history will be wiped.</p>
            <div className="confirm-btns">
              <button className="cancel-btn" onClick={() => setShowDeleteConfirm(false)}>Stay Mindful</button>
              <button className="delete-final-btn" onClick={clearAllData}>Delete Everything</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodJournal;