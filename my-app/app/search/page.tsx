'use client';

import { useState } from 'react';
import Link from 'next/link';

const ITEMS = [
  {
    id: "rl-basics",
    title: "Reinforcement Learning Basics",
    tags: ["rl", "learning", "agents"],
    snippet: "Introduction to rewards, policies, and environments."
  },
  {
    id: "tool-calling",
    title: "Tool Calling and Function Schemas",
    tags: ["agents", "llm", "tools"],
    snippet: "How agents invoke external tools using structured calls."
  },
  {
    id: "dom-snapshots",
    title: "DOM Snapshot Summarization",
    tags: ["browser", "dom", "agents"],
    snippet: "Reducing web pages to structured, agent-readable state."
  },
  {
    id: "eval-harness",
    title: "Agent Evaluation Harness",
    tags: ["agents", "evaluation"],
    snippet: "Benchmarking success rates, retries, and failure modes."
  },
  {
    id: "memory-store",
    title: "Memory Stores for Agents",
    tags: ["agents", "memory"],
    snippet: "Persisting trajectories and preferences across runs."
  },
  {
    id: "retry-logic",
    title: "Retries and Verifiers",
    tags: ["agents", "reliability"],
    snippet: "Detecting failure and deciding when to retry actions."
  },
  {
    id: "selectors",
    title: "Stable Selectors with data-testid",
    tags: ["browser", "reliability"],
    snippet: "Designing DOM elements for robust automation."
  },
  {
    id: "context-compose",
    title: "Context Composition for LLM Prompts",
    tags: ["llm", "agents"],
    snippet: "Choosing what information to feed into an agent prompt."
  }
];

type SearchResult = typeof ITEMS[0];

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    
    const query = searchQuery.trim().toLowerCase();
    
    if (!query) {
      setResults([]);
      return;
    }

    // Simple substring matching
    const matches = ITEMS.filter(item => {
      const titleMatch = item.title.toLowerCase().includes(query);
      const tagsMatch = item.tags.some(tag => tag.toLowerCase().includes(query));
      const snippetMatch = item.snippet.toLowerCase().includes(query);
      return titleMatch || tagsMatch || snippetMatch;
    });

    setResults(matches);
  };

  const handleClear = () => {
    setSearchQuery('');
    setResults([]);
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="search-container">
      <header className="bg-white shadow mb-8" data-testid="search-header">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-end items-center">
          <div className="flex items-center gap-3" data-testid="user-account-section">
            <span className="text-sm text-gray-700">John Doe</span>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold" data-testid="user-avatar">
              JD
            </div>
          </div>
        </div>
      </header>
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8" data-testid="search-title">
          Search
        </h1>

        <form onSubmit={handleSearch} className="mb-8" data-testid="search-form">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter search query..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              data-testid="search-input"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              data-testid="search-submit"
            >
              Search
            </button>
            {searchQuery && (
              <button
                type="button"
                onClick={handleClear}
                className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                data-testid="search-clear"
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {!hasSearched && (
          <div className="text-center py-12" data-testid="results-empty">
            <p className="text-gray-500">Enter a query</p>
          </div>
        )}

        {hasSearched && searchQuery.trim() && results.length === 0 && (
          <div className="text-center py-12" data-testid="results-none">
            <p className="text-gray-500">No results found</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4" data-testid="results-count">
                {results.length} {results.length === 1 ? 'result' : 'results'}
              </h2>
              <ul className="space-y-4" data-testid="results-list">
                {results.map((result, index) => (
                  <li
                    key={result.id}
                    className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    data-testid={`result-${index}`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2" data-testid={`result-title-${index}`}>
                          {result.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">{result.snippet}</p>
                        <div className="flex flex-wrap gap-2" data-testid={`result-tags-${index}`}>
                          {result.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Link
                        href={`/item/${result.id}`}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 whitespace-nowrap"
                        data-testid={`result-open-${index}`}
                      >
                        Open
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
