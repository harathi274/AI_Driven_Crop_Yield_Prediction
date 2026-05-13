import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import '../home.css'

const API_URL = 'http://127.0.0.1:5000/api'

/* ===== Animated Number ===== */
const AnimatedNumber = ({ value, suffix = '' }) => {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (!value) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let start = 0
          const duration = 1500
          const increment = value / (duration / 16)
          const timer = setInterval(() => {
            start += increment
            if (start >= value) {
              setDisplay(value)
              clearInterval(timer)
            } else {
              setDisplay(Math.floor(start * 10) / 10)
            }
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <span ref={ref}>{display}{suffix}</span>
  )
}

function Predict() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [formData, setFormData] = useState({
    crop_type: 'Rice',
    region: 'Punjab',
    season: 'Kharif',
    n: '', p: '', k: '',
    temperature: '', humidity: '', rainfall: '',
    ph: '', soil_moisture: '',
    sunlight_hours: '', ndvi: ''
  })

  const cropOptions = ['Rice','Wheat','Maize','Cotton','Sugarcane','Groundnut','Soybean','Chickpea','Mustard','Potato','Tomato','Onion','Chilli','Turmeric','Other']
  const regionOptions = ['Punjab','Haryana','Uttar Pradesh','Bihar','West Bengal','Madhya Pradesh','Rajasthan','Gujarat','Maharashtra','Karnataka','Andhra Pradesh','Telangana','Tamil Nadu','Kerala','Odisha','Assam','Other']
  const seasonOptions = ['Kharif','Rabi','Zaid','Whole Year']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    setResult(null)
    try {
      const user_id = localStorage.getItem('user_id');
      const payload = {
        user_id: user_id ? parseInt(user_id, 10) : null,
        ...formData,
        n: parseFloat(formData.n) || 0,
        p: parseFloat(formData.p) || 0,
        k: parseFloat(formData.k) || 0,
        temperature: parseFloat(formData.temperature) || 25,
        humidity: parseFloat(formData.humidity) || 60,
        rainfall: parseFloat(formData.rainfall) || 800,
        ph: parseFloat(formData.ph) || 6.5,
        soil_moisture: parseFloat(formData.soil_moisture) || 30,
        sunlight_hours: parseFloat(formData.sunlight_hours) || 7,
        ndvi: parseFloat(formData.ndvi) || 0.6
      }
      const res = await fetch(API_URL + '/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (data.success) {
        setResult(data)
        setTimeout(() => {
          navigate('/result', { state: { result: data } })
        }, 2500)
      } else {
        alert('Prediction failed: ' + data.error)
      }
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const isValid = () => {
    return formData.crop_type && formData.region && formData.season &&
           formData.n !== '' && formData.p !== '' && formData.k !== '' &&
           formData.temperature !== '' && formData.humidity !== '' && formData.rainfall !== ''
  }

  const howItWorks = [
    { num: '01', title: 'Enter Details', desc: 'Fill crop type, region, soil nutrients, weather data.' },
    { num: '02', title: 'AI Processing', desc: 'ML model analyzes all parameters to forecast yield.' },
    { num: '03', title: 'Get Results', desc: 'Receive precise yield predictions with confidence.' }
  ]

  return (
    <div className="predict-premium">
      {/* Grid pattern overlay */}
      <div className="predict-grid-overlay" />

      <div className="predict-container">
        {/* Page Title */}
        <h1 className="predict-title">
          Crop Yield Prediction
          <span className="predict-title-accent" />
        </h1>

        {/* How it Works - Horizontal 3-step row */}
        <div className="predict-how-steps">
          {howItWorks.map((step) => (
            <div key={step.num} className="predict-how-card">
              <div className="predict-step-num">{step.num}</div>
              <div className="predict-step-title">{step.title}</div>
              <div className="predict-step-desc">{step.desc}</div>
            </div>
          ))}
        </div>

        {/* Main Form Glass Card - Centered */}
        <div className="predict-glass-card">
          {/* Form fields in 2-column grid */}
          <div className="predict-form-grid">
            <div className="predict-form-group">
              <label className="predict-label">Crop Type</label>
              <select name="crop_type" value={formData.crop_type} onChange={handleChange} className="predict-select">
                {cropOptions.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="predict-form-group">
              <label className="predict-label">State / Region</label>
              <select name="region" value={formData.region} onChange={handleChange} className="predict-select">
                {regionOptions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Season</label>
              <select name="season" value={formData.season} onChange={handleChange} className="predict-select">
                {seasonOptions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Nitrogen (N) <span className="predict-unit">kg/ha</span></label>
              <input type="number" name="n" value={formData.n} onChange={handleChange} className="predict-input" placeholder="120" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Phosphorus (P) <span className="predict-unit">kg/ha</span></label>
              <input type="number" name="p" value={formData.p} onChange={handleChange} className="predict-input" placeholder="60" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Potassium (K) <span className="predict-unit">kg/ha</span></label>
              <input type="number" name="k" value={formData.k} onChange={handleChange} className="predict-input" placeholder="40" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Temperature <span className="predict-unit">°C</span></label>
              <input type="number" name="temperature" value={formData.temperature} onChange={handleChange} className="predict-input" placeholder="25" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Humidity <span className="predict-unit">%</span></label>
              <input type="number" name="humidity" value={formData.humidity} onChange={handleChange} className="predict-input" placeholder="65" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Rainfall <span className="predict-unit">mm</span></label>
              <input type="number" name="rainfall" value={formData.rainfall} onChange={handleChange} className="predict-input" placeholder="800" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Soil pH</label>
              <input type="number" step="0.1" name="ph" value={formData.ph} onChange={handleChange} className="predict-input" placeholder="6.5" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Soil Moisture <span className="predict-unit">%</span></label>
              <input type="number" name="soil_moisture" value={formData.soil_moisture} onChange={handleChange} className="predict-input" placeholder="30" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">Sunlight <span className="predict-unit">hrs/day</span></label>
              <input type="number" name="sunlight_hours" value={formData.sunlight_hours} onChange={handleChange} className="predict-input" placeholder="7" />
            </div>
            <div className="predict-form-group">
              <label className="predict-label">NDVI (0.0 - 1.0)</label>
              <input type="number" step="0.01" name="ndvi" value={formData.ndvi} onChange={handleChange} className="predict-input" placeholder="0.6" />
            </div>
          </div>

          {/* Predict Button */}
          <button
            className="predict-btn"
            onClick={handleSubmit}
            disabled={!isValid() || loading}
          >
            {loading ? (
              <span className="predict-spinner" />
            ) : (
              <>
                <span>🔮</span>
                <span>Predict Yield</span>
              </>
            )}
          </button>
        </div>

        {/* Pro Tip - Full width */}
        <div className="predict-tip-card">
          <div className="predict-tip-icon">💡</div>
          <div className="predict-tip-text">
            <strong>Pro Tip:</strong> Accurate NPK values and rainfall data significantly improve prediction accuracy.
          </div>
        </div>

        {/* Result Card */}
        {result && (
          <div className="predict-result-card">
            <div className="predict-result-label">Predicted Yield</div>
            <div className="predict-result-value">
              <AnimatedNumber value={result.predicted_yield || 0} />
              <span className="predict-result-unit"> tonnes/ha</span>
            </div>
            <div className="predict-confidence">
              <div className="predict-confidence-bar">
                <div
                  className="predict-confidence-fill"
                  style={{ width: `${(result.confidence || 0.85) * 100}%` }}
                />
              </div>
              <span className="predict-confidence-text">
                Confidence: {Math.round((result.confidence || 0.85) * 100)}%
              </span>
            </div>
            <div className="predict-result-note">
              Redirecting to full results...
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Predict

