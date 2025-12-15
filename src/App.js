import React, { useState } from 'react';
import './App.css';
import useEventListener from './hooks/useEventListener.jsx';
import useFetch from './hooks/useFetch';

function App() {
  const [clicks, setClicks] = useState(0);
  const [showKey, setShowKey] = useState(false);
  const [lastKey, setLastKey] = useState('');

  useEventListener(typeof window !== 'undefined' ? window : null, 'click', () => setClicks((c) => c + 1));
  useEventListener(showKey ? (typeof window !== 'undefined' ? window : null) : null, 'keydown', (e) => setLastKey(e.key));

  const { data, loading, error, refetch } = useFetch('https://jsonplaceholder.typicode.com/todos?_limit=5');

  return (
    <div className="App" style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>useEventListener checks</h2>
      <div style={{ marginBottom: 12 }}>
        <div>Window clicks: {clicks}</div>
      </div>
      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <input type="checkbox" checked={showKey} onChange={(e) => setShowKey(e.target.checked)} />
          Show last pressed key
        </label>
        {showKey && <div style={{ marginTop: 8 }}>Last key: {lastKey}</div>}
      </div>

      <h2>useFetch checks</h2>
      <div style={{ marginBottom: 8 }}>
        <button onClick={refetch}>Refetch</button>
      </div>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error.message || 'Error'}</div>}
      {Array.isArray(data) && (
        <ul>
          {data.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
