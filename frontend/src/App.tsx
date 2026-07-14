import { useState } from 'react';
import './App.css';
import { searchRoute } from './services/api';
import type { RouteSearchResponse } from './types/route';

function App() {
  const [from, setFrom] = useState('Alpha');
  const [to, setTo] = useState('Zeta');
  const [mode, setMode] = useState<'shortest' | 'fastest'>('fastest');
  const [result, setResult] = useState<RouteSearchResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const route = await searchRoute(from, to, mode);
      setResult(route);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch route.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Metro Route Search</p>
        <h1>Find the fastest path across the city network.</h1>
        <p className="subtitle">
          Search between stations, compare route options, and view transfer details in one place.
        </p>

        <form className="search-form" onSubmit={handleSubmit}>
          <label>
            From
            <input value={from} onChange={(event) => setFrom(event.target.value)} required />
          </label>
          <label>
            To
            <input value={to} onChange={(event) => setTo(event.target.value)} required />
          </label>
          <label>
            Mode
            <select value={mode} onChange={(event) => setMode(event.target.value as 'shortest' | 'fastest')}>
              <option value="fastest">Fastest</option>
              <option value="shortest">Shortest</option>
            </select>
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Searching…' : 'Search Route'}
          </button>
        </form>

        {error ? <p className="error">{error}</p> : null}

        {result ? (
          <article className="results-card">
            <h2>Route summary</h2>
            <p>
              <strong>Stations:</strong> {result.stations.join(' → ')}
            </p>
            <p>
              <strong>Total travel time:</strong> {result.totalTravelTime} min
            </p>
            <p>
              <strong>Transfers:</strong> {result.transferCount}
            </p>
            <p>
              <strong>Lines used:</strong> {result.lines.join(', ')}
            </p>
          </article>
        ) : null}
      </section>
    </main>
  );
}

export default App;
