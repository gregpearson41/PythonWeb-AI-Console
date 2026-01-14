import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import './App.css';

function App() {
  const [sessionId] = useState(uuidv4());
  const [step, setStep] = useState(1); // 1 = initial, 2 = refine
  const [initialPrompt, setInitialPrompt] = useState('');
  const [refinementPrompt, setRefinementPrompt] = useState('');
  const [initialResponse, setInitialResponse] = useState('');
  const [refinedResponse, setRefinedResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [tokensUsed, setTokensUsed] = useState({ initial: 0, refined: 0 });

  const handleInitialSubmit = async (e) => {
    e.preventDefault();
    if (!initialPrompt.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/chat/initial', {
        prompt: initialPrompt,
        session_id: sessionId
      });

      setInitialResponse(response.data.response);
      setTokensUsed(prev => ({ ...prev, initial: response.data.tokens_used }));
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to get initial response');
    } finally {
      setLoading(false);
    }
  };

  const handleRefinementSubmit = async (e) => {
    e.preventDefault();
    if (!refinementPrompt.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/chat/refine', {
        prompt: refinementPrompt,
        session_id: sessionId
      });

      setRefinedResponse(response.data.response);
      setTokensUsed(prev => ({ ...prev, refined: response.data.tokens_used }));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to get refined response');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    try {
      await axios.post('/api/chat/reset', { session_id: sessionId });
      setStep(1);
      setInitialPrompt('');
      setRefinementPrompt('');
      setInitialResponse('');
      setRefinedResponse('');
      setError('');
      setTokensUsed({ initial: 0, refined: 0 });
    } catch (err) {
      setError('Failed to reset conversation');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="brand-container">
          <h1>TechLifeCorp AI Assistant</h1>
          <p className="tagline">Two-Step AI Conversation System</p>
        </div>
      </header>

      <main className="App-main">
        <div className="container">
          {error && (
            <div className="error-message">
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Step 1: Initial Prompt */}
          <div className={`chat-section ${step === 1 ? 'active' : 'completed'}`}>
            <div className="step-header">
              <span className="step-number">1</span>
              <h2>Initial Context</h2>
            </div>

            {step === 1 ? (
              <form onSubmit={handleInitialSubmit}>
                <div className="form-group">
                  <label htmlFor="initial-prompt">Enter your initial prompt:</label>
                  <textarea
                    id="initial-prompt"
                    value={initialPrompt}
                    onChange={(e) => setInitialPrompt(e.target.value)}
                    placeholder="e.g., Explain quantum computing in simple terms..."
                    rows="4"
                    disabled={loading}
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading || !initialPrompt.trim()}>
                  {loading ? 'Processing...' : 'Send Initial Prompt'}
                </button>
              </form>
            ) : (
              <div className="conversation-display">
                <div className="message user-message">
                  <strong>You:</strong>
                  <p>{initialPrompt}</p>
                </div>
                <div className="message ai-message">
                  <strong>AI Response:</strong>
                  <p>{initialResponse}</p>
                  <span className="token-count">Tokens: {tokensUsed.initial}</span>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Refinement */}
          {step === 2 && (
            <div className="chat-section active">
              <div className="step-header">
                <span className="step-number">2</span>
                <h2>Refine & Expand</h2>
              </div>

              {!refinedResponse ? (
                <form onSubmit={handleRefinementSubmit}>
                  <div className="form-group">
                    <label htmlFor="refinement-prompt">Refine or add to the response:</label>
                    <textarea
                      id="refinement-prompt"
                      value={refinementPrompt}
                      onChange={(e) => setRefinementPrompt(e.target.value)}
                      placeholder="e.g., Can you provide a practical example? or Make it more detailed..."
                      rows="4"
                      disabled={loading}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={loading || !refinementPrompt.trim()}>
                    {loading ? 'Processing...' : 'Refine Response'}
                  </button>
                </form>
              ) : (
                <div className="conversation-display">
                  <div className="message user-message">
                    <strong>You:</strong>
                    <p>{refinementPrompt}</p>
                  </div>
                  <div className="message ai-message">
                    <strong>AI Response:</strong>
                    <p>{refinedResponse}</p>
                    <span className="token-count">Tokens: {tokensUsed.refined}</span>
                  </div>
                </div>
              )}

              <div className="action-buttons">
                <button onClick={handleReset} className="btn btn-secondary">
                  Start New Conversation
                </button>
              </div>
            </div>
          )}

          {/* Token Summary */}
          {(tokensUsed.initial > 0 || tokensUsed.refined > 0) && (
            <div className="token-summary">
              <strong>Total Tokens Used:</strong> {tokensUsed.initial + tokensUsed.refined}
            </div>
          )}
        </div>
      </main>

      <footer className="App-footer">
        <p>&copy; 2026 TechLifeCorp. All rights reserved.</p>
        <p className="footer-links">
          <a href="http://www.TechLifeCorp.com" target="_blank" rel="noopener noreferrer">
            www.TechLifeCorp.com
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
