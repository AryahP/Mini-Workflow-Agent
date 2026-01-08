'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

const ITEMS = [
  {
    id: "rl-basics",
    title: "Reinforcement Learning Basics",
    tags: ["rl", "learning", "agents"],
    snippet: "Introduction to rewards, policies, and environments.",
    content: "Reinforcement Learning (RL) is a type of machine learning where an agent learns to make decisions by taking actions in an environment to maximize cumulative rewards. The agent learns through trial and error, receiving feedback in the form of rewards or penalties."
  },
  {
    id: "tool-calling",
    title: "Tool Calling and Function Schemas",
    tags: ["agents", "llm", "tools"],
    snippet: "How agents invoke external tools using structured calls.",
    content: "Tool calling allows language models to interact with external systems by generating structured function calls. This enables agents to perform actions like querying databases, calling APIs, or executing code, extending their capabilities beyond text generation."
  },
  {
    id: "dom-snapshots",
    title: "DOM Snapshot Summarization",
    tags: ["browser", "dom", "agents"],
    snippet: "Reducing web pages to structured, agent-readable state.",
    content: "DOM snapshots provide a structured representation of web page state that agents can process. By capturing the Document Object Model in a simplified format, agents can understand page structure, locate elements, and make decisions about interactions."
  },
  {
    id: "eval-harness",
    title: "Agent Evaluation Harness",
    tags: ["agents", "evaluation"],
    snippet: "Benchmarking success rates, retries, and failure modes.",
    content: "An evaluation harness is a systematic framework for testing agent performance. It measures success rates, tracks retry attempts, identifies failure modes, and provides metrics for comparing different agent implementations or configurations."
  },
  {
    id: "memory-store",
    title: "Memory Stores for Agents",
    tags: ["agents", "memory"],
    snippet: "Persisting trajectories and preferences across runs.",
    content: "Memory stores enable agents to maintain state across multiple interactions. By persisting conversation history, user preferences, and past actions, agents can provide more contextual and personalized responses while learning from previous experiences."
  },
  {
    id: "retry-logic",
    title: "Retries and Verifiers",
    tags: ["agents", "reliability"],
    snippet: "Detecting failure and deciding when to retry actions.",
    content: "Retry logic and verifiers improve agent reliability by detecting when actions fail and determining appropriate retry strategies. Verifiers check action outcomes, while retry logic implements exponential backoff, maximum attempt limits, and error recovery strategies."
  },
  {
    id: "selectors",
    title: "Stable Selectors with data-testid",
    tags: ["browser", "reliability"],
    snippet: "Designing DOM elements for robust automation.",
    content: "Using data-testid attributes provides stable selectors for browser automation. Unlike CSS classes or element positions that may change with styling updates, data-testid attributes create reliable anchors for agents and testing frameworks to locate elements."
  },
  {
    id: "context-compose",
    title: "Context Composition for LLM Prompts",
    tags: ["llm", "agents"],
    snippet: "Choosing what information to feed into an agent prompt.",
    content: "Context composition involves selecting and organizing information to include in LLM prompts. Effective composition balances providing enough context for accurate responses while staying within token limits and maintaining relevance to the task at hand."
  }
];

export default function ItemPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  
  const item = ITEMS.find(i => i.id === id);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50" data-testid="item-not-found">
        <header className="bg-white shadow mb-8">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <Link href="/search" className="text-blue-600 hover:text-blue-800" data-testid="back-to-search">
              ← Back to Search
            </Link>
            <div className="flex items-center gap-3" data-testid="user-account-section">
              <span className="text-sm text-gray-700">John Doe</span>
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold" data-testid="user-avatar">
                JD
              </div>
            </div>
          </div>
        </header>
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Item Not Found</h1>
            <p className="text-gray-600 mb-6">The item you're looking for doesn't exist.</p>
            <Link
              href="/search"
              className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
            >
              Back to Search
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" data-testid="item-container">
      <header className="bg-white shadow mb-8" data-testid="item-header">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link href="/search" className="text-blue-600 hover:text-blue-800 font-medium" data-testid="back-to-search">
            ← Back to Search
          </Link>
          <div className="flex items-center gap-3" data-testid="user-account-section">
            <span className="text-sm text-gray-700">John Doe</span>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold" data-testid="user-avatar">
              JD
            </div>
          </div>
        </div>
      </header>
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg p-8" data-testid="item-details">
          <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="item-title">
            {item.title}
          </h1>
          
          <div className="flex flex-wrap gap-2 mb-6" data-testid="item-tags">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Summary</h2>
            <p className="text-gray-600" data-testid="item-snippet">
              {item.snippet}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Details</h2>
            <p className="text-gray-700 leading-relaxed" data-testid="item-content">
              {item.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
