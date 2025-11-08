import React, { useState, FormEvent } from 'react';
import './SearchInput.css';

interface SearchInputProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

/**
 * SearchInput Component
 * 
 * Renders a search input field with a search button
 * Handles form validation and submission
 */
const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validate query
    const trimmedQuery = query.trim();
    
    if (!trimmedQuery) {
      setError('Please enter a search query');
      return;
    }
    
    // Clear error and trigger search
    setError('');
    onSearch(trimmedQuery);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  return (
    <div className="search-input-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="input-wrapper">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Search FAQs... (e.g., trust badges)"
            className={`search-input ${error ? 'error' : ''}`}
            disabled={isLoading}
            aria-label="Search query"
            aria-invalid={!!error}
            aria-describedby={error ? 'search-error' : undefined}
          />
          <button
            type="submit"
            className="search-button"
            disabled={isLoading || !query.trim()}
            aria-label="Search"
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Searching...
              </>
            ) : (
              <>
                <span className="search-icon">🔍</span>
                Search
              </>
            )}
          </button>
        </div>
        {error && (
          <div id="search-error" className="error-message" role="alert">
            {error}
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchInput;

