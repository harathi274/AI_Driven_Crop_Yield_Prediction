import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:5000/api/chatbot';

function Chatbot() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "🌿 Welcome to AgroBot! I'm your AI Farming Assistant. Ask me about crop recommendations, irrigation tips, pest control, or yield predictions.",
      isBot: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      animationDelay: 0,
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [quickSuggestions] = useState([
    'Best crops for monsoon?',
    'Irrigation tips',
    'Pest control',
  ]);

  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = [
    'English',
    'Hindi (हिंदी)',
    'Telugu (తెలుగు)',
    'Tamil (தமிழ்)',
    'Kannada (ಕನ್ನಡ)',
    'Marathi (मराठी)',
    'Bengali (বাংলা)',
    'Gujarati (ગુજરાતી)',
    'Punjabi (ਪੰਜਾਬੀ)',
  ];

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userText = input;
    const userMessage = {
      id: Date.now(),
      text: userText,
      isBot: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      animationDelay: 0,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          language: selectedLanguage,
        }),
      });

      const data = await res.json();

      const botMessage = {
        id: Date.now() + 1,
        text: data.reply || "Sorry, I didn't understand. Try asking about crops, irrigation, or pests.",
        isBot: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        animationDelay: 0.1,
      };

      setTimeout(() => {
        setMessages((prev) => [...prev, botMessage]);
        setIsTyping(false);
      }, 800);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I\'m having trouble connecting. Please try again.',
        isBot: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        animationDelay: 0.1,
      };

      setTimeout(() => {
        setMessages((prev) => [...prev, errorMessage]);
        setIsTyping(false);
      }, 800);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendQuickSuggestion = (text) => {
    setInput(text);
    inputRef.current?.focus();
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0a1628',
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        position: 'relative',
      }}
    >
      {/* Radial glow */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          width: '400px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(168,255,62,0.1) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          zIndex: 0,
          borderRadius: '50%',
        }}
      />

      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          height: '80vh',
          maxHeight: '700px',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          zIndex: 1,
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ fontSize: '1.8rem' }}>🌿</div>

          <div>
            <div
              style={{
                fontSize: '1.5rem',
                fontWeight: '800',
                color: '#a8ff3e',
                marginBottom: '2px',
              }}
            >
              AgroBot
            </div>

            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>
              Your AI Farming Assistant
              <div
                style={{
                  fontSize: '0.75rem',
                  background: 'rgba(168,255,62,0.2)',
                  color: '#a8ff3e',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  marginTop: '4px',
                  display: 'inline-block',
                }}
              >
                Responding in: {selectedLanguage}
              </div>
            </div>
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '10px',
                height: '10px',
                background: '#a8ff3e',
                borderRadius: '50%',
                animation: 'pulse 2s infinite',
              }}
            />

            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(168,255,62,0.4)',
                color: '#a8ff3e',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '0.85rem',
                cursor: 'pointer',
                outline: 'none',
                appearance: 'none',
              }}
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            padding: '20px 28px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {messages.map((message) => (
            <div
              key={message.id}
              style={{
                display: 'flex',
                justifyContent: message.isBot ? 'flex-start' : 'flex-end',
                marginBottom: '8px',
                opacity: 0,
                transform: `translateX(${message.isBot ? '-20px' : '20px'})`,
                animation: `slideInMessage 0.4s ease-out ${message.animationDelay}s forwards`,
              }}
            >
              <div
                style={{
                  maxWidth: '75%',
                  padding: '14px 18px',
                  borderRadius: message.isBot ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
                  background: message.isBot ? 'rgba(255,255,255,0.08)' : '#a8ff3e',
                  color: message.isBot ? 'white' : '#0a1628',
                  fontSize: '0.95rem',
                  lineHeight: '1.5',
                  position: 'relative',
                  border: message.isBot ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  boxShadow: message.isBot ? '0 2px 10px rgba(0,0,0,0.2)' : '0 2px 8px rgba(168,255,62,0.3)',
                }}
              >
                {message.text}
                <div
                  style={{
                    fontSize: '0.7rem',
                    color: message.isBot ? 'rgba(255,255,255,0.4)' : 'rgba(10,22,40,0.7)',
                    marginTop: '6px',
                    textAlign: message.isBot ? 'left' : 'right',
                  }}
                >
                  {message.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-start',
                marginBottom: '8px',
              }}
            >
              <div
                style={{
                  maxWidth: '75%',
                  padding: '14px 18px',
                  borderRadius: '18px 18px 18px 4px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'white',
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <div style={{ width: '6px', height: '6px', background: '#a8ff3e', borderRadius: '50%', animation: 'bounce1 1.4s infinite' }} />
                  <div style={{ width: '6px', height: '6px', background: '#a8ff3e', borderRadius: '50%', animation: 'bounce2 1.4s infinite' }} />
                  <div style={{ width: '6px', height: '6px', background: '#a8ff3e', borderRadius: '50%', animation: 'bounce3 1.4s infinite' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions + Input */}
        <div
          style={{
            padding: '0 28px 28px 28px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '20px',
            }}
          >
            {quickSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => sendQuickSuggestion(suggestion)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: 'rgba(255,255,255,0.8)',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(168,255,62,0.15)';
                  e.currentTarget.style.borderColor = '#a8ff3e';
                  e.currentTarget.style.color = '#a8ff3e';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask AgroBot about farming..."
              style={{
                flex: 1,
                padding: '14px 20px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '24px',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.2s',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#a8ff3e';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(168,255,62,0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              disabled={isTyping}
            />

            <button
              onClick={sendMessage}
              disabled={!input.trim() || isTyping}
              style={{
                width: '48px',
                height: '48px',
                background: input.trim() && !isTyping ? '#a8ff3e' : 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '50%',
                color: input.trim() && !isTyping ? '#0a1628' : 'rgba(255,255,255,0.5)',
                fontSize: '1.2rem',
                cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                fontWeight: 'bold',
              }}
            >
              ➤
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInMessage {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes bounce1 {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          30% {
            transform: translateY(-10px);
          }
        }

        @keyframes bounce2 {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          35% {
            transform: translateY(-8px);
          }
        }

        @keyframes bounce3 {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-6px);
          }
        }
      `}</style>
    </div>
  );
}

export default Chatbot;

