import { useEffect, useRef, useState } from 'react';
import { FaComments, FaPaperPlane, FaRobot, FaTimes } from 'react-icons/fa';
import { chatApiUrl } from './data.js';
import './chatbot.css';

const SUGGESTIONS = [
  'What is your experience?',
  'Tell me about your RAG projects',
  'What is your tech stack?',
];

const GREETING = "Hi! I'm Aman's AI assistant. Ask me about his projects, skills or experience.";

function renderInline(text) {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<]+)/g)
    .map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }

      const markdownLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/i);
      if (markdownLink) {
        return (
          <a key={i} href={markdownLink[2]} target="_blank" rel="noopener noreferrer">
            {markdownLink[1]}
          </a>
        );
      }

      if (/^https?:\/\//i.test(part)) {
        const punctuation = part.match(/[.,!?;:]+$/)?.[0] || '';
        const url = punctuation ? part.slice(0, -punctuation.length) : part;
        return (
          <span key={i}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url}
            </a>
            {punctuation}
          </span>
        );
      }

      return part;
    });
}

function Markdown({ text }) {
  const blocks = [];
  let list = null;

  text.split('\n').forEach((raw) => {
    const line = raw.trim();
    const bullet = line.match(/^[-*]\s+(.*)$/);
    if (bullet) {
      if (!list) {
        list = [];
        blocks.push({ type: 'ul', items: list });
      }
      list.push(bullet[1]);
      return;
    }
    list = null;
    if (line) blocks.push({ type: 'p', text: line });
  });

  return blocks.map((block, i) =>
    block.type === 'ul' ? (
      <ul key={i}>
        {block.items.map((item, j) => (
          <li key={j}>{renderInline(item)}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>{renderInline(block.text)}</p>
    ),
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'bot', text: GREETING }]);
  const [loading, setLoading] = useState(false);
  const [hasSentFirstMessage, setHasSentFirstMessage] = useState(false);
  const [showWakeNotice, setShowWakeNotice] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
  }, [messages, loading, open]);

  async function sendMessage(text) {
    const query = text.trim();
    if (!query || loading) return;

    const isFirstMessage = !hasSentFirstMessage;
    if (isFirstMessage) {
      setHasSentFirstMessage(true);
      setShowWakeNotice(true);
    }
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${chatApiUrl}?query=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      const data = await res.json();
      const reply = typeof data === 'string' ? data : JSON.stringify(data);
      setMessages((prev) => [...prev, { role: 'bot', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: 'Sorry, I could not reach the assistant right now. Please try again in a moment.' },
      ]);
    } finally {
      setLoading(false);
      if (isFirstMessage) setShowWakeNotice(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="chatbot">
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Aman's AI assistant">
          <div className="chat-header">
            <span className="chat-avatar">
              <FaRobot />
            </span>
            <div className="chat-title">
              <strong>Aman's AI Assistant</strong>
              <small>Ask about projects, skills & experience</small>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <FaTimes />
            </button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg chat-${m.role}`}>
                {m.role === 'bot' ? <Markdown text={m.text} /> : <p>{m.text}</p>}
              </div>
            ))}
            {loading && (
              <div className="chat-msg chat-bot chat-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            )}
            {showWakeNotice && loading && (
              <div className="chat-wake-notice" role="status">
                Server is waking up, please wait...
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="chat-suggestions">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => sendMessage(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Message"
              maxLength={500}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
      >
        {open ? <FaTimes /> : <FaComments />}
        {!open && <span>Ask AI</span>}
      </button>
    </div>
  );
}
