import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

/* ===== Weather Widget Component ===== */
const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState(null)
  const [location, setLocation] = useState(null)
  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [manualCity, setManualCity] = useState('')

  const getWeatherCondition = (code) => {
    if (code === 0) return { emoji: '☀️', text: 'Clear Sky' }
    if ([1,2,3].includes(code)) return { emoji: '🌤️', text: 'Partly Cloudy' }
    if ([45,48].includes(code)) return { emoji: '🌫️', text: 'Foggy' }
    if ([51,53,55].includes(code)) return { emoji: '🌦️', text: 'Drizzle' }
    if ([61,63,65].includes(code)) return { emoji: '🌧️', text: 'Rainy' }
    if ([71,73,75].includes(code)) return { emoji: '❄️', text: 'Snowy' }
    if ([80,81,82].includes(code)) return { emoji: '🌩️', text: 'Showers' }
    if (code === 95) return { emoji: '⛈️', text: 'Thunderstorm' }
    return { emoji: '🌤️', text: 'Mostly Cloudy' }
  }

  const getFarmingAdvice = (condition, temp) => {
    if (condition.text.includes('Rain')) return '💡 Good day to avoid spraying pesticides'
    if (condition.text.includes('Clear') || condition.text === 'Sunny') return '💡 Great day for harvesting and field work'
    if (condition.text.includes('Cloudy')) return '💡 Ideal conditions for transplanting seedlings'
    if (temp > 35) return '💡 Ensure adequate irrigation today'
    return '💡 Check soil moisture before planting'
  }

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported')
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        setLocation({ lat: latitude, lon: longitude })

        try {
          // Weather API
          const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m,precipitation_probability`
          )
          const weatherData = await weatherRes.json()
          setWeatherData(weatherData)

          // Reverse geocoding
          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          )
          const geoData = await geoRes.json()
          const cityName = geoData.address?.city || geoData.address?.town || 'Unknown'
          setCity(cityName)
        } catch (err) {
          setError('Failed to fetch weather data')
        } finally {
          setLoading(false)
        }
      },
      () => {
        setError('Location access denied')
        setLoading(false)
      }
    )
  }, [])

  const handleManualSearch = async () => {
    if (!manualCity.trim()) return
    try {
      setLoading(true)
      setError('')
      // For simplicity, use fixed coords for demo - in production use geocoding service
      const demoLat = 28.6139 // Delhi
      const demoLon = 77.2090
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${demoLat}&longitude=${demoLon}&current_weather=true&hourly=relativehumidity_2m,precipitation_probability`
      )
      const data = await res.json()
      setWeatherData(data)
      setCity('Delhi (Demo)')
    } catch (err) {
      setError('Search failed')
    } finally {
      setLoading(false)
    }
  }

  const current = weatherData?.current_weather
  const condition = current ? getWeatherCondition(current.weathercode) : null
  const hourly = weatherData?.hourly
  const humidity = hourly?.relativehumidity_2m ? hourly.relativehumidity_2m[0] : 0
  const rainProb = hourly?.precipitation_probability ? hourly.precipitation_probability[0] : 0
  const feelsLike = current ? Math.round(current.temperature - 2) : 0

  if (loading) {
    return (
      <div style={{
        maxWidth: '900px',
        margin: '30px auto',
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '24px',
        padding: '30px',
        textAlign: 'center',
        color: 'white',
        animation: 'pulse 2s infinite'
      }}>
        <div style={{ fontSize: '1.5rem', marginBottom: '20px' }}>🌍 Detecting your location...</div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto' }}>
      <div style={{
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '24px',
        padding: '30px',
        color: 'white'
      }}>
        {error ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'rgba(255,255,255,0.6)' }}>
              📍 Location unavailable
            </div>
            <div style={{
              display: 'flex',
              gap: '12px',
              maxWidth: '300px',
              margin: '0 auto'
            }}>
              <input
                value={manualCity}
                onChange={(e) => setManualCity(e.target.value)}
                placeholder="Enter city name"
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  color: 'white',
                  outline: 'none'
                }}
              />
              <button
                onClick={handleManualSearch}
                style={{
                  padding: '12px 20px',
                  background: '#a8ff3e',
                  color: '#0a1628',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Search
              </button>
            </div>
          </div>
        ) : current ? (
          <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Left - Main Weather */}
            <div style={{ flex: 1, minWidth: '300px' }}>
              <div style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '12px', color: 'white' }}>
                {Math.round(current.temperature)}°C
              </div>
              <div style={{ fontSize: '1.3rem', marginBottom: '8px', color: 'rgba(255,255,255,0.9)' }}>
                {condition.emoji} {condition.text}
              </div>
              <div style={{ fontSize: '1.2rem', color: '#a8ff3e', marginBottom: '8px' }}>
                📍 {city}
              </div>
              <div style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)' }}>
                {new Date().toLocaleString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>

            {/* Right - Info Pills */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px',
                padding: '12px 20px',
                minWidth: '100px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>💧</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{humidity || 0}%</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>Humidity</div>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px',
                padding: '12px 20px',
                minWidth: '100px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>🌧️</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{rainProb || 0}%</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>Rain Chance</div>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px',
                padding: '12px 20px',
                minWidth: '100px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>🌡️</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{feelsLike}°C</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>Feels Like</div>
              </div>
            </div>

            {/* Farming Advice */}
            {condition && (
              <div style={{
                marginTop: '24px',
                padding: '16px 24px',
                background: 'rgba(168,255,62,0.15)',
                borderRadius: '16px',
                borderLeft: '4px solid #a8ff3e',
                color: 'white'
              }}>
                {getFarmingAdvice(condition, current.temperature)}
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)' }}>
            No weather data available
          </div>
        )}
      </div>
    </div>
  )
}
import '../home.css'

/* ===== Floating Particles Component ===== */
const FloatingParticles = () => {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 3,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: Math.random() * 6 + 8,
    opacity: Math.random() * 0.4 + 0.1
  }))

  return (
    <div className="particles-container">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: p.opacity
          }}
        />
      ))}
    </div>
  )
}

/* ===== Animated Counter ===== */
const AnimatedCounter = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let start = 0
          const duration = 2000
          const increment = end / (duration / 16)
          const timer = setInterval(() => {
            start += increment
            if (start >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, hasAnimated])

  return (
    <div ref={ref} className="stat-pill">
      <div className="stat-number">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

/* ===== Scroll Reveal Wrapper ===== */
const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className={`reveal ${visible ? 'reveal-visible' : ''}`}>
      {children}
    </div>
  )
}

function Home() {
  const features = [
    {
      title: 'Crop Prediction',
      desc: 'AI-powered yield forecasting using soil, weather & sensor data for optimal harvest planning.',
      icon: '🌾',
      link: '/predict'
    },
    {
      title: 'Analytics',
      desc: 'Deep insights into crop performance, regional trends, and predictive analytics dashboards.',
      icon: '📊',
      link: '/analytics'
    },
    {
      title: 'AI Chatbot',
      desc: 'Multilingual farming assistant answering questions on crops, pests, fertilizers & weather.',
      icon: '🤖',
      link: '/chatbot'
    }
  ]

  const stats = [
    { end: 10, suffix: 'K+', label: 'Farmers' },
    { end: 95, suffix: '%', label: 'Accuracy' },
    { end: 50, suffix: '+', label: 'Crops' },
    { end: 1, suffix: '', label: 'Real-time Data' }
  ]

  return (
    <div className="home-premium">
      {/* ===== Top Navigation Bar ===== */}
      <nav className="home-nav">
        <div className="home-nav-inner">
          <Link to="/" className="home-logo">
            <span className="home-logo-icon">🌿</span>
            <span className="home-logo-text">AgroYield</span>
          </Link>
          <div className="home-nav-links">
            <Link to="/predict" className="home-nav-link">Predict</Link>
            <Link to="/analytics" className="home-nav-link">Analytics</Link>
            <Link to="/chatbot" className="home-nav-link">Chat</Link>
            <Link to="/history" className="home-nav-link">History</Link>
          </div>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section className="home-hero">
        <FloatingParticles />

        <div className="home-hero-content">
          <Reveal>
            <div className="hero-glass-card">
              <div className="hero-badge">🚀 AI-Powered Agriculture</div>
              <h1 className="hero-title">
                Smart Farming,<br />
                <span className="hero-accent">Smarter</span> Decisions
              </h1>
              <p className="hero-subtitle">
                Harness the power of artificial intelligence to predict crop yields,
                analyze farming data, and get expert advice in your language.
              </p>
              <div className="hero-cta-group">
                <Link to="/predict" className="hero-cta-primary">
                  Predict Crop Yield
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link to="/analytics" className="hero-cta-secondary">
                  View Analytics
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Weather Widget ===== */}
      <section className="home-weather">
        <WeatherWidget />
      </section>

      {/* ===== Stats Row ===== */}
      <section className="home-stats">
        <Reveal>
          <div className="stats-row">
            {stats.map((s, i) => (
              <AnimatedCounter key={i} end={s.end} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* ===== Features Section ===== */}
      <section className="home-features">
        <Reveal>
          <h2 className="section-title">
            Powerful <span className="section-accent">Features</span>
          </h2>
        </Reveal>
        <div className="features-grid">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 150}>
              <Link to={f.link} className="feature-glass-card">
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-arrow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== How It Works ===== */}
      <section className="home-how">
        <Reveal>
          <h2 className="section-title">
            How It <span className="section-accent">Works</span>
          </h2>
        </Reveal>
        <div className="steps-grid">
          {[
            { num: '01', title: 'Enter Data', desc: 'Input soil nutrients, weather conditions, and crop details.' },
            { num: '02', title: 'AI Analysis', desc: 'Our ML models process your data for accurate predictions.' },
            { num: '03', title: 'Get Insights', desc: 'Receive yield forecasts, recommendations, and analytics.' }
          ].map((step, i) => (
            <Reveal key={step.num} delay={i * 150}>
              <div className="step-card">
                <div className="step-number">{step.num}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== Supported Languages ===== */}
      <section className="home-languages">
        <Reveal>
          <h2 className="section-title">
            Speak Your <span className="section-accent">Language</span>
          </h2>
          <div className="lang-grid">
            {['English', 'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Bengali', 'Marathi', 'Gujarati', 'Punjabi'].map((lang) => (
              <span key={lang} className="lang-pill">{lang}</span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ===== Footer ===== */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span>🌿</span> AgroYield
          </div>
          <p className="footer-text">
            Empowering Indian farmers with AI-driven crop yield prediction and smart farming insights.
          </p>
          <p className="footer-copy">Built for Indian farmers using AI/ML technology</p>
        </div>
      </footer>

      {/* ===== Floating Chatbot Button ===== */}
      <Link to="/chatbot" className="floating-chat-btn" aria-label="Open chatbot">
        <span className="floating-chat-icon">💬</span>
        <span className="floating-chat-pulse" />
      </Link>
    </div>
  )
}

export default Home

