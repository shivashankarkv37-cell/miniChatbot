import { useRef, useState } from 'react'

// Change this value (or set VITE_CHAT_API_URL) when your backend address changes.
const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL ?? 'http://localhost:8080/ai/chat'

function App() {
  const [message, setMessage] = useState('')
  const [conversation, setConversation] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const textareaRef = useRef(null)

  const sendMessage = async () => {
    const trimmedMessage = message.trim()
    if (!trimmedMessage || isLoading) return

    setConversation((current) => [...current, { role: 'user', content: trimmedMessage }])
    setMessage('')
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch(`${CHAT_API_URL}?message=${encodeURIComponent(trimmedMessage)}`)
      if (!response.ok) throw new Error('Chat service unavailable')

      const text = await response.text()
      setConversation((current) => [
        ...current,
        { role: 'assistant', content: text || 'No response was returned.' },
      ])
    } catch {
      setError('Unable to connect to Ollama. Make sure Ollama is running on your machine.')
    } finally {
      setIsLoading(false)
      textareaRef.current?.focus()
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  return (
    <main className="app-shell">
      <section className="chat-page" aria-label="Ollama Llama 3.2 chat">
        <header className="page-header">
          <div className="eyebrow"><span className="eyebrow-dot" /> LOCAL AI ASSISTANT</div>
          <h1>Ollama LLM Chat</h1>
          <p>Chat with locally running Llama 3.2 using Ollama</p>
        </header>

        <section className="composer-card" aria-label="Message input">
          <label htmlFor="message">Your message</label>
          <div className="composer-row">
            <textarea
              ref={textareaRef}
              id="message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message here..."
              rows="4"
              disabled={isLoading}
            />
            <button type="button" onClick={sendMessage} disabled={!message.trim() || isLoading}>
              {isLoading ? 'Sending...' : 'Send'}
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="keyboard-hint"><kbd>Enter</kbd> to send <span>·</span> <kbd>Shift + Enter</kbd> for a new line</p>
        </section>

        <section className="response-card" aria-live="polite" aria-label="Ollama response">
          <div className="response-header">
            <div>
              <h2>Ollama <span>(Llama 3.2)</span></h2>
              <p>Your local AI model</p>
            </div>
            <div className="connection-status"><span /> Connected</div>
          </div>

          <div className="response-label">Response:</div>
          <div className="conversation-area">
            {conversation.length === 0 && !isLoading ? (
              <div className="empty-state">
                <div className="empty-icon">✦</div>
                <h3>Start a conversation!</h3>
                <p>Type your message above and click Send to get a response from Llama 3.2.</p>
              </div>
            ) : (
              <div className="messages">
                {conversation.map((item, index) => (
                  <article className={`message ${item.role}`} key={`${item.role}-${index}`}>
                    <div className="message-meta">{item.role === 'user' ? 'You' : 'Ollama (Llama 3.2)'}</div>
                    <p>{item.content}</p>
                  </article>
                ))}
                {isLoading && (
                  <div className="thinking" aria-label="Ollama is thinking">
                    <span>Ollama is thinking</span>
                    <i /><i /><i />
                  </div>
                )}
              </div>
            )}
          </div>
          {error && <p className="error-message" role="alert">{error}</p>}
        </section>

        <aside className="info-card">
          <div className="info-icon">i</div>
          <div>
            <strong>Make sure Ollama is running on your machine.</strong>
            <p><code>http://localhost:11434</code><span className="info-divider" /> Model: <b>llama3.2</b></p>
          </div>
        </aside>
      </section>
    </main>
  )
}

export default App
