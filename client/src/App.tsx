import { useState } from 'react';
import SearchInput from './components/SearchInput';
import SearchResults from './components/SearchResults';
import { searchFAQs } from './services/api';
import type { FAQ, SearchState } from './types';
import './App.css';

function App() {
  const [results, setResults] = useState<FAQ[]>([]);
  const [summary, setSummary] = useState<string>('');
  const [sources, setSources] = useState<string[]>([]);
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [state, setState] = useState<SearchState>('idle');

  const handleSearch = async (query: string) => {
    // Set loading state
    setState('loading');
    setError('');
    setMessage('');

    try {
      // Call API
      const response = await searchFAQs(query);

      // Check if no results
      if (response.results.length === 0) {
        setState('empty');
        setMessage(response.message || 'No matches found for your query');
        setResults([]);
        setSummary('');
        setSources([]);
      } else {
        // Success with results
        setState('success');
        setResults(response.results);
        setSummary(response.summary || '');
        setSources(response.sources || []);
        setMessage('');
      }
    } catch (err) {
      // Error state
      setState('error');
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setResults([]);
      setSummary('');
      setSources([]);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Mini Search</h1>
        <p className="app-subtitle">
          Fast and accurate FAQ search powered by keyword matching
        </p>
      </header>

      <main className="app-main">
        <SearchInput onSearch={handleSearch} isLoading={state === 'loading'} />
        <SearchResults
          results={results}
          summary={summary}
          sources={sources}
          message={message}
          error={error}
          state={state}
        />
      </main>

      <footer className="app-footer">
        <p>
          Built with React + TypeScript + Express |{' '}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
