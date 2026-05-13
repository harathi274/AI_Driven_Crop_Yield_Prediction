import { useState, useEffect } from 'react';

const getWeatherCondition = (code) => {
  if (code === 0) return { emoji: '☀️', text: 'Clear sky' };
  if ([1,2,3].includes(code)) return { emoji: '⛅', text: 'Partly cloudy' };
  if ([45,48].includes(code)) return { emoji: '🌫️', text: 'Foggy' };
  if ([51,53,55].includes(code)) return { emoji: '🌦️', text: 'Drizzle' };
  if ([61,63,65].includes(code)) return { emoji: '🌧️', text: 'Rainy' };
  if ([71,73,75].includes(code)) return { emoji: '❄️', text: 'Snowy' };
  if ([80,81,82].includes(code)) return { emoji: '🌧️', text: 'Showers' };
  if (code === 95) return { emoji: '⛈️', text: 'Thunderstorm' };
  return { emoji: '🌤️', text: 'Cloudy' };
};

export default function Weather() {
  const [weatherData, setWeatherData] = useState(null);
  const [location, setLocation] = useState(null);
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [manualCity, setManualCity] = useState('');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLocation({ lat, lon });
        try {
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,precipitation_probability,temperature_2m,windspeed_10m,uv_index&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode&timezone=auto`);
          const data = await res.json();
          setWeatherData(data);
          const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
          const geoData = await geoRes.json();
          setCity(geoData.address?.city || geoData.address?.town || 'Location');
        } catch (e) {
          setError('Failed to load weather data');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Location denied');
        setLoading(false);
      }
    );
  }, []);

  const handleSearch = async () => {
    if (!manualCity.trim()) return;
    try {
      setLoading(true);
      const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(manualCity)}&format=json&limit=1`);
      const geoData = await geoRes.json();
      if (geoData.length) {
        const { lat, lon } = geoData[0];
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,precipitation_probability,temperature_2m,windspeed_10m,uv_index&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode&timezone=auto`);
        const data = await res.json();
        setWeatherData(data);
        setLocation({ lat: parseFloat(lat), lon: parseFloat(lon) });
        setCity(manualCity);
        setError('');
      } else {
        setError('City not found');
      }
    } catch (e) {
      setError('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const current = weatherData?.current_weather;
  const hourly = weatherData?.hourly;
  const daily = weatherData?.daily;
  const condition = current ? getWeatherCondition(current.weathercode) : null;
  const humidity = hourly?.relativehumidity_2m[0] ?? 0;
  const rainChance = hourly?.precipitation_probability[0] ?? 0;
  const windSpeed = hourly?.windspeed_10m[0] ?? 0;
  const uvIndex = hourly?.uv_index[0] ?? 0;
  const feelsLike = current ? Math.round(current.temperature - 2) : 0;

  const farmingTips = [];
  if (rainChance > 50) {
    farmingTips.push('🚫 Avoid pesticide spraying');
    farmingTips.push('✅ Good for indoor tasks');
    farmingTips.push('💧 Skip irrigation — rain expected');
  }
  if (current?.temperature > 38) {
    farmingTips.push('🌡️ Heat stress alert for crops');
    farmingTips.push('💧 Increase irrigation');
    farmingTips.push('⏰ Field work early morning only');
  }
  if (uvIndex > 7) {
    farmingTips.push('😎 High UV — protect yourself');
    farmingTips.push('🌿 Check for leaf burn');
  }
  if (current?.temperature >= 20 && current?.temperature <= 30 && rainChance < 20 && windSpeed < 20) {
    farmingTips.push('✅ Perfect day for harvesting');
    farmingTips.push('✅ Good for transplanting');
    farmingTips.push('✅ Ideal spraying conditions');
  }

  const crops = [
    { name: 'Rice', emoji: '🌾', suitable: current?.temperature >= 20 && current?.temperature <= 35 && rainChance > 30 },
    { name: 'Wheat', emoji: '🌿', suitable: current?.temperature >= 10 && current?.temperature <= 25 && rainChance < 40 },
    { name: 'Cotton', emoji: '☁️', suitable: current?.temperature >= 25 && current?.temperature <= 35 && rainChance < 30 },
    { name: 'Sugarcane', emoji: '🎋', suitable: current?.temperature >= 25 && current?.temperature <= 38 },
    { name: 'Maize', emoji: '🌽', suitable: current?.temperature >= 18 && current?.temperature <= 32 },
    { name: 'Tomato', emoji: '🍅', suitable: current?.temperature >= 15 && current?.temperature <= 30 && windSpeed < 25 }
  ].map(crop => {
    const badge = crop.suitable ? '✅ Suitable' : '⚠️ Moderate';
    const color = crop.suitable ? '#a8ff3e' : '#ffd700';
    const reason = crop.suitable ? 'Optimal conditions' : 'Monitor closely';
    return { ...crop, badge, color, reason };
  });

  const getDayName = (daysAhead) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[new Date().getDay() + daysAhead];
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a1628 0%, #1a3a2a 50%, #0a1628 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'system-ui' }}>
        <div style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '24px', padding: '60px 40px', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', animation: 'pulse 2s infinite' }}>🌍</div>
          <div style={{ fontSize: '1.5rem', marginTop: '16px' }}>Detecting your location...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0a1628 0%, #1a3a2a 50%, #0a1628 100%)',
      padding: '20px', 
      color: 'white', 
      fontFamily: 'system-ui, sans-serif' 
    }}>
      {/* Header */}
      <div style={{ maxWidth: '900px', margin: '0 auto 40px', textAlign: 'center' }}>
<h1 style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 8px 0', color: 'white', opacity: 1, textShadow: 'none' }}>🌤️ Weather</h1>
        <p style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.5)', margin: '0 0 12px 0' }}>
          Farming weather intelligence
        </p>
        {city && <div style={{ fontSize: '1.3rem', color: '#a8ff3e', marginBottom: '4px' }}>📍 {city}</div>}
        <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)' }}>
          Last updated {new Date().toLocaleString()}
        </div>
      </div>

      {/* Current Weather Hero */}
      {current && (
        <div style={{ 
          maxWidth: '900px', margin: '0 auto 40px', 
          background: 'rgba(255,255,255,0.07)', 
          backdropFilter: 'blur(24px)', 
          border: '1px solid rgba(255,255,255,0.15)', 
          borderRadius: '24px', 
          padding: '40px', 
          display: 'flex', 
          gap: '40px', 
          alignItems: 'center' 
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '5rem', fontWeight: '800', marginBottom: '16px' }}>
              {Math.round(current.temperature)}°C
            </div>
            <div style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'rgba(255,255,255,0.9)' }}>
              {condition.emoji} {condition.text}
            </div>
            <div style={{ fontSize: '1.3rem', marginBottom: '8px', color: 'rgba(255,255,255,0.7)' }}>
              Feels like {feelsLike}°C
            </div>
            <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.6)' }}>
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', flex: 1 }}>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '12px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>💧</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '600' }}>{humidity}%</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Humidity</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '12px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>🌧️</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '600' }}>{rainChance}%</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Rain</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '12px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>💨</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '600' }}>{windSpeed.toFixed(1)} km/h</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Wind</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '12px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>☀️</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '600' }}>{uvIndex}</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>UV Index</div>
            </div>
          </div>
        </div>
      )}

      {/* Farming Advisor */}
      {farmingTips.length > 0 && (
        <div style={{ 
          maxWidth: '900px', margin: '0 auto 40px',
          background: 'rgba(255,255,255,0.07)', 
          backdropFilter: 'blur(24px)', 
          border: '1px solid rgba(255,255,255,0.15)', 
          borderRadius: '24px', 
          padding: '30px' 
        }}>
<h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '24px', color: 'white', opacity: 1 }}>🌾 Today's Farming Advisor</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            {farmingTips.map((tip, i) => (
              <div key={i} style={{ 
                background: 'rgba(168,255,62,0.15)', 
                border: '1px solid rgba(168,255,62,0.3)', 
                borderRadius: '16px', 
                padding: '12px 20px', 
                color: 'white', 
                flex: '1 1 280px' 
              }}>
                {tip}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7-Day Forecast */}
      {daily && (
        <div style={{ 
          maxWidth: '900px', margin: '0 auto 40px',
          background: 'rgba(255,255,255,0.07)', 
          backdropFilter: 'blur(24px)', 
          border: '1px solid rgba(255,255,255,0.15)', 
          borderRadius: '24px', 
          padding: '30px', 
          overflowX: 'auto' 
        }}>
<h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '24px', color: 'white', opacity: 1 }}>📅 7-Day Forecast</h2>
          <div style={{ display: 'flex', gap: '16px' }}>
            {daily.time.slice(0,7).map((time, i) => {
              const condition = getWeatherCondition(daily.weathercode[i]);
              const isToday = i === 0;
              return (
                <div key={time} style={{
                  minWidth: '110px', 
                  background: isToday ? 'rgba(168,255,62,0.1)' : 'rgba(255,255,255,0.06)',
                  border: isToday ? '1px solid #a8ff3e' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px', 
                  padding: '20px 12px', 
                  textAlign: 'center' 
                }}>
                  <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
                    {getDayName(i)}
                  </div>
                  <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{condition.emoji}</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '4px' }}>
                    {Math.round(daily.temperature_2m_max[i])}°
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)' }}>
                    {Math.round(daily.temperature_2m_min[i])}°
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#a8ff3e' }}>
                    {Math.round(daily.precipitation_probability_max[i])}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Hourly Forecast */}
      {hourly && (
        <div style={{ 
          maxWidth: '900px', margin: '0 auto 40px',
          background: 'rgba(255,255,255,0.07)', 
          backdropFilter: 'blur(24px)', 
          border: '1px solid rgba(255,255,255,0.15)', 
          borderRadius: '24px', 
          padding: '30px', 
          overflowX: 'auto' 
        }}>
<h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '24px', color: 'white', opacity: 1 }}>🕐 Hourly Forecast</h2>
          <div style={{ display: 'flex', gap: '12px' }}>
            {hourly.time.slice(0,24).map((time, i) => {
              const hour = new Date(time).getHours();
              const hourStr = hour % 12 === 0 ? '12' : hour % 12;
              const ampm = hour < 12 ? 'AM' : 'PM';
              const temp = Math.round(hourly.temperature_2m[i]);
              return (
                <div key={time} style={{ 
                  minWidth: '70px', 
                  background: 'rgba(255,255,255,0.06)', 
                  borderRadius: '12px', 
                  padding: '12px 8px', 
                  textAlign: 'center' 
                }}>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>
                    {hourStr}{ampm}
                  </div>
                  <div style={{ fontSize: '1.4rem', fontWeight: '600', color: 'white' }}>
                    {temp}°
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Crop Suitability */}
      {crops.length > 0 && (
        <div style={{ 
          maxWidth: '900px', margin: '0 auto 40px',
          background: 'rgba(255,255,255,0.07)', 
          backdropFilter: 'blur(24px)', 
          border: '1px solid rgba(255,255,255,0.15)', 
          borderRadius: '24px', 
          padding: '30px' 
        }}>
<h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '24px', color: 'white', opacity: 1 }}>🌱 Crop Suitability Today</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {crops.map((crop, i) => (
              <div key={i} style={{ 
                background: 'rgba(255,255,255,0.06)', 
                borderRadius: '16px', 
                padding: '20px', 
                border: `2px solid ${crop.color}`,
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px' 
              }}>
                <div style={{ fontSize: '2rem' }}>{crop.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '4px' }}>{crop.name}</div>
                  <div style={{ 
                    padding: '4px 12px', 
                    background: crop.color === '#a8ff3e' ? 'rgba(168,255,62,0.2)' : 'rgba(255,215,0,0.2)',
                    color: crop.color,
                    borderRadius: '12px', 
                    fontSize: '0.85rem', 
                    fontWeight: '600', 
                    display: 'inline-block' 
                  }}>
                    {crop.badge}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                    {crop.reason}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error + Search */}
      {error && (
        <div style={{ 
          maxWidth: '500px', margin: '40px auto',
          background: 'rgba(255,255,255,0.07)', 
          backdropFilter: 'blur(24px)', 
          border: '1px solid rgba(255,255,255,0.15)', 
          borderRadius: '24px', 
          padding: '40px', 
          textAlign: 'center' 
        }}>
          <div style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>
            📍 {error}
          </div>
          <div style={{ display: 'flex', gap: '12px', maxWidth: '300px', margin: '0 auto' }}>
            <input
              value={manualCity}
              onChange={(e) => setManualCity(e.target.value)}
              placeholder="Enter city name"
              style={{ 
                flex: 1,
                padding: '14px 20px', 
                background: 'rgba(255,255,255,0.08)', 
                border: '1px solid rgba(255,255,255,0.2)', 
                borderRadius: '16px', 
                color: 'white', 
                fontSize: '1rem' 
              }}
              onFocus={(e) => e.target.style.borderColor = '#a8ff3e'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
            />
            <button
              onClick={handleSearch}
              style={{
                padding: '14px 24px',
                background: '#a8ff3e',
                color: '#0a1628',
                border: 'none',
                borderRadius: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

