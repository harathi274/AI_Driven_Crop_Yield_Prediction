import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const languages = {
  en: { code: 'en', label: 'EN' },
  te: { code: 'te', label: 'తె' },
  hi: { code: 'hi', label: 'हि' },
  ta: { code: 'ta', label: 'த' },
  kn: { code: 'kn', label: 'ಕ' },
  mr: { code: 'mr', label: 'म' },
  bn: { code: 'bn', label: 'বা' },
  gu: { code: 'gu', label: 'ગુ' }
};

const translations = {
  en: {
    login: 'Login',
    signup: 'Sign Up',
    phone: 'Phone Number',
    password: 'Password',
    forgot: 'Forgot Password?',
    loginBtn: 'Login',
    or: '— or continue with —',
    google: 'Continue with Google',
    name: 'Full Name',
    state: 'Select State',
    confirm: 'Confirm Password',
    createBtn: 'Create Account'
  },
  te: {
    login: 'లాగిన్',
    signup: 'సైన్ అప్',
    phone: 'ఫోన్ నంబర్',
    password: 'పాస్వర్డ్',
    forgot: 'పాస్వర్డ్ మర్చిపోయారా?',
    loginBtn: 'లాగిన్',
    or: '— లేదా కొనసాగించండి —',
    google: 'గూగుల్‌తో కొనసాగించు',
    name: 'పూర్తి పేరు',
    state: 'రాష్ట్రం ఎంచుకోండి',
    confirm: 'పాస్వర్డ్ నిర్ధారించండి',
    createBtn: 'ఖాతా తయారు చేయి'
  },
  hi: {
    login: 'लॉगिन',
    signup: 'साइन अप',
    phone: 'फोन नंबर',
    password: 'पासवर्ड',
    forgot: 'पासवर्ड भूल गए?',
    loginBtn: 'लॉगिन',
    or: '— या जारी रखें —',
    google: 'Google से जारी रखें',
    name: 'पूरा नाम',
    state: 'राज्य चुनें',
    confirm: 'पासवर्ड की पुष्टि करें',
    createBtn: 'खाता बनाएं'
  },
  ta: {
    login: 'உள்நுழை',
    signup: 'பதிவு செய்',
    phone: 'தொலைபேசி எண்',
    password: 'கடவுச்சொல்',
    forgot: 'கடவுச்சொல் மறந்தீர்களா?',
    loginBtn: 'உள்நுழை',
    or: '— அல்லது தொடரவும் —',
    google: 'Google மூலம் தொடர்க',
    name: 'முழு பெயர்',
    state: 'மாநிலம் தேர்ந்தெடு',
    confirm: 'கடவுச்சொல் உறுதிப்படுத்து',
    createBtn: 'கணக்கு உருவாக்கு'
  },
  kn: {
    login: 'ಲಾಗಿನ್',
    signup: 'ಸೈನ್ ಅಪ್',
    phone: 'ಫೋನ್ ನಂಬರ್',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    forgot: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?',
    loginBtn: 'ಲಾಗಿನ್',
    or: '— ಅಥವಾ ಮುಂದುವರಿಯಿರಿ —',
    google: 'Google ನಲ್ಲಿ ಮುಂದುವರಿಯಿರಿ',
    name: 'ಪೂರ್ಣ ಹೆಸರು',
    state: 'ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ',
    confirm: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢಪಡಿಸಿ',
    createBtn: 'ಖಾತೆ ರಚಿಸಿ'
  },
  mr: {
    login: 'लॉगिन',
    signup: 'साइन अप',
    phone: 'फोन नंबर',
    password: 'पासवर्ड',
    forgot: 'पासवर्ड विसरलात?',
    loginBtn: 'लॉगिन',
    or: '— किंवा चालू ठेवा —',
    google: 'Google सह सुरू ठेवा',
    name: 'पूर्ण नाव',
    state: 'राज्य निवडा',
    confirm: 'पासवर्ड पुष्टी करा',
    createBtn: 'खाते तयार करा'
  },
  bn: {
    login: 'লগইন',
    signup: 'সাইন আপ',
    phone: 'ফোন নম্বর',
    password: 'পাসওয়ার্ড',
    forgot: 'পাসওয়ার্ড ভুলে গেছেন?',
    loginBtn: 'লগইন',
    or: '— অথবা চালিয়ে যান —',
    google: 'Google দিয়ে চালিয়ে যান',
    name: 'পুরো নাম',
    state: 'রাজ্য বেছে নিন',
    confirm: 'পাসওয়ার্ড নিশ্চিত করুন',
    createBtn: 'অ্যাকাউন্ট তৈরি করুন'
  },
  gu: {
    login: 'લૉગિન',
    signup: 'સાઇન અપ',
    phone: 'ફોન નંબર',
    password: 'પાસવર્ડ',
    forgot: 'પાસવર્ડ ભૂલ્યા?',
    loginBtn: 'લૉગિન',
    or: '— અથવા ચાલુ રાખો —',
    google: 'Google સાથે ચાલુ રાખો',
    name: 'પૂરું નામ',
    state: 'રાજ્ય પસંદ કરો',
    confirm: 'પાસવર્ડ કન્ફર્મ કરો',
    createBtn: 'એકાઉન્ટ બનાવો'
  }
};

export default function Login() {
  const [activeTab, setActiveTab] = useState('login');
  const [lang, setLang] = useState('en');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    state: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [selectFocus, setSelectFocus] = useState(false);
  const navigate = useNavigate();

  const t = translations[lang];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (activeTab === 'login') {
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      if (!formData.password) newErrors.password = 'Password is required';
    } else {
      if (!formData.name) newErrors.name = 'Name is required';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      if (!formData.state) newErrors.state = 'State is required';
      if (!formData.password) newErrors.password = 'Password is required';
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
      if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const API_BASE = 'http://127.0.0.1:5000/api';
      const isLogin = activeTab === 'login';
      const endpoint = isLogin ? `${API_BASE}/login` : `${API_BASE}/register`;

      const payload = {
        name: formData.name || 'Farmer',
        phone: formData.phone,
        state: formData.state || 'Andhra Pradesh',
        password: formData.password,
      };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!data.success) {
        alert(data.error || 'Authentication failed');
        return;
      }

      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('user_id', String(data.user_id));
      localStorage.setItem('userName', data.name || 'Farmer');
      localStorage.setItem('userState', data.state || formData.state || 'Andhra Pradesh');

      navigate('/');
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleGoogleLogin = () => {
    setShowGoogleModal(true);
  };

  const handleGoogleAccountSelect = () => {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('userName', 'Farmer');
    localStorage.setItem('loginMethod', 'google');
    setShowGoogleModal(false);
    navigate('/');
  };

  const handleSocialLogin = (provider) => {
    // Mock social login handler
    const providerNames = {
      'microsoft': 'Microsoft',
      'facebook': 'Facebook',
      'twitter': 'Twitter',
      'sso': 'SSO'
    };

    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('userName', 'Farmer');
    localStorage.setItem('loginMethod', provider);
    localStorage.setItem('providerName', providerNames[provider]);

    // Show a brief success message (mock)
    alert(`Successfully logged in with ${providerNames[provider]}! Redirecting...`);
    navigate('/');
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '12px',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box'
  };

  const buttonStyle = {
    width: '100%',
    padding: '14px',
    background: '#a8ff3e',
    color: '#0a1628',
    fontWeight: 'bold',
    borderRadius: '12px',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer',
    marginBottom: '16px'
  };

  const glassButtonStyle = {
    width: '100%',
    padding: '14px 16px',
    background: 'rgba(255,255,255,0.07)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '12px',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px'
  };

  const errorStyle = {
    color: '#ff6b6b',
    fontSize: '12px',
    marginTop: '-12px',
    marginBottom: '16px',
    textAlign: 'left'
  };

  return (
    <>
      <style>{`
        .lang-row::-webkit-scrollbar { display: none; }
        .lang-row { scrollbar-width: none; -ms-overflow-style: none; }
        select option { background: #0a1628; color: white; padding: 8px; }
      `}</style>
      
      {showGoogleModal && (
        <>
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.7)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }} onClick={() => setShowGoogleModal(false)} />
          <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1001,
            background: 'rgba(10,22,40,0.95)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '24px',
            padding: '32px',
            width: '320px'
          }}>
            <h3 style={{ color: 'white', margin: '0 0 8px 0', fontSize: '1.2rem' }}>🔍 Google Sign In</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', margin: '0 0 24px 0', fontSize: '0.9rem' }}>Select your account:</p>
            <div 
              onClick={handleGoogleAccountSelect}
              style={{
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px',
                cursor: 'pointer',
                marginBottom: '12px',
                color: 'white'
              }}
              onMouseEnter={(e) => e.target.style.borderColor = '#a8ff3e'}
              onMouseLeave={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            >
              👤 farmer@gmail.com
            </div>
            <div 
              onClick={handleGoogleAccountSelect}
              style={{
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px',
                cursor: 'pointer',
                color: 'white'
              }}
              onMouseEnter={(e) => e.target.style.borderColor = '#a8ff3e'}
              onMouseLeave={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            >
              👤 agro.user@gmail.com
            </div>
            <button 
              onClick={() => setShowGoogleModal(false)}
              style={{
                width: '100%',
                padding: '10px',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                marginTop: '16px'
              }}
            >
              Cancel
            </button>
          </div>
        </>
      )}

      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        background: 'linear-gradient(135deg, #0a1628 0%, #1a3a2a 50%, #0a1628 100%)',
        padding: '20px',
        fontFamily: 'system-ui, sans-serif'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '24px',
          padding: '40px 32px',
          width: '100%',
          maxWidth: '400px',
          margin: '20px'
        }}>
          {/* Language Selector */}
          <div className="lang-row" style={{ 
            display: 'flex', 
            gap: '6px', 
            justifyContent: 'center', 
            marginBottom: '24px', 
            flexWrap: 'nowrap', 
            overflowX: 'auto',
            paddingBottom: '8px'
          }}>
            {Object.values(languages).map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                style={{
                  padding: '6px 12px',
                  fontSize: '12px',
                  background: lang === code ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                  color: lang === code ? '#0a1628' : 'white',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  fontWeight: lang === code ? 'bold' : '500',
                  whiteSpace: 'nowrap',
                  flexShrink: 0
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ fontSize: '3rem' }}>🌿</div>
            <h1 style={{ color: '#a8ff3e', fontSize: '2rem', fontWeight: '800', margin: '8px 0 4px 0' }}>AgroYield</h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', margin: 0 }}>AI-Powered Farming Intelligence</p>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <button
              onClick={() => setActiveTab('login')}
              style={{
                flex: 1,
                padding: '12px',
                background: activeTab === 'login' ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                backdropFilter: activeTab === 'login' ? 'none' : 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px',
                color: activeTab === 'login' ? '#0a1628' : 'white',
                fontWeight: activeTab === 'login' ? 'bold' : '600',
                cursor: 'pointer'
              }}
            >
              {t.login}
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              style={{
                flex: 1,
                padding: '12px',
                background: activeTab === 'signup' ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                backdropFilter: activeTab === 'signup' ? 'none' : 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px',
                color: activeTab === 'signup' ? '#0a1628' : 'white',
                fontWeight: activeTab === 'signup' ? 'bold' : '600',
                cursor: 'pointer'
              }}
            >
              {t.signup}
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {activeTab === 'signup' && (
              <input
                name="name"
                placeholder={t.name}
                value={formData.name}
                onChange={handleInputChange}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = '#a8ff3e'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              />
            )}

            <input
              name="phone"
              type="tel"
              placeholder={t.phone}
              value={formData.phone}
              onChange={handleInputChange}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#a8ff3e'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            />
            {errors.phone && <div style={errorStyle}>{errors.phone}</div>}

            {activeTab === 'signup' && (
              <div style={{ position: 'relative', marginBottom: '16px' }}>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  onFocus={() => setSelectFocus(true)}
                  onBlur={() => setSelectFocus(false)}
                  style={{
                    ...inputStyle,
                    appearance: 'none',
                    WebkitAppearance: 'none',
                    MozAppearance: 'none',
                    backgroundImage: `url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwgMC41KSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 16px center',
                    paddingRight: '48px',
                    cursor: 'pointer',
                    borderColor: selectFocus ? '#a8ff3e' : 'rgba(255,255,255,0.15)'
                  }}
                >
                  <option value="">{t.state}</option>
                  {indianStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
            )}
            {errors.state && <div style={errorStyle}>{errors.state}</div>}

            <div style={{ position: 'relative', marginBottom: '16px' }}>
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder={t.password}
                value={formData.password}
                onChange={handleInputChange}
                style={{ ...inputStyle, marginBottom: 0, paddingRight: '48px' }}
                onFocus={(e) => e.target.parentNode.style.borderColor = '#a8ff3e'}
                onBlur={(e) => e.target.parentNode.style.borderColor = 'rgba(255,255,255,0.15)'}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', 
                  right: '14px', 
                  top: '50%',
                  transform: 'translateY(-50%)', 
                  cursor: 'pointer',
                  fontSize: '18px', 
                  color: 'rgba(255,255,255,0.5)'
                }}
              >
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>
            {errors.password && <div style={errorStyle}>{errors.password}</div>}

            {activeTab === 'signup' && (
              <div style={{ position: 'relative', marginBottom: '16px' }}>
                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder={t.confirm}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  style={{ ...inputStyle, marginBottom: 0, paddingRight: '48px' }}
                  onFocus={(e) => e.target.parentNode.style.borderColor = '#a8ff3e'}
                  onBlur={(e) => e.target.parentNode.style.borderColor = 'rgba(255,255,255,0.15)'}
                />
                <span
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: 'absolute', 
                    right: '14px', 
                    top: '50%',
                    transform: 'translateY(-50%)', 
                    cursor: 'pointer',
                    fontSize: '18px', 
                    color: 'rgba(255,255,255,0.5)'
                  }}
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </span>
              </div>
            )}
            {errors.confirmPassword && <div style={errorStyle}>{errors.confirmPassword}</div>}

            {activeTab === 'login' && (
              <div style={{ textAlign: 'right', marginBottom: '16px' }}>
                <a href="#" style={{ color: '#a8ff3e', fontSize: '12px', textDecoration: 'none' }}>
                  {t.forgot}
                </a>
              </div>
            )}

            <button type="submit" style={buttonStyle}>
              {activeTab === 'login' ? t.loginBtn : t.createBtn}
            </button>

            <div style={{ textAlign: 'center', margin: '24px 0', color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
              {t.or}
            </div>

            <button type="button" style={glassButtonStyle} onClick={handleGoogleLogin}>
              🔍 {t.google}
            </button>

            {/* Additional Social Login Options */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button
                type="button"
                onClick={() => handleSocialLogin('microsoft')}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => e.target.style.borderColor = '#a8ff3e'}
                onMouseLeave={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="1" width="10" height="10" fill="#F25022" rx="2"/>
                  <rect x="13" y="1" width="10" height="10" fill="#7FBA00" rx="2"/>
                  <rect x="1" y="13" width="10" height="10" fill="#00A4EF" rx="2"/>
                  <rect x="13" y="13" width="10" height="10" fill="#FFB900" rx="2"/>
                </svg>
                Microsoft
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('facebook')}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => e.target.style.borderColor = '#a8ff3e'}
                onMouseLeave={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.387 10.954 10.125 11.854v-8.385H7.078v-3.47h3.04V9.413h3.04v-2.641c0-3.015 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.613 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
                </svg>
                Facebook
              </button>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={() => handleSocialLogin('twitter')}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => e.target.style.borderColor = '#a8ff3e'}
                onMouseLeave={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.73 8.865-7.03 8.074H1.557l7.73-8.864-6.19-7.09H5.45l5.957 6.83L18.244 2.25z" fill="#1DA1F2"/>
                </svg>
                Twitter/X
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('sso')}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => e.target.style.borderColor = '#a8ff3e'}
                onMouseLeave={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5 10 5 10-5-5-2.5-5 2.5z" fill="#4B5563"/>
                </svg>
                SSO
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
