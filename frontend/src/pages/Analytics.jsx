import { useState, useEffect } from 'react';

export default function Analytics() {
  const [timeFilter, setTimeFilter] = useState('This Week');
  const [animateBars, setAnimateBars] = useState(false);

  const timeFilters = ['This Week', 'This Month', 'This Year'];

  // Mock chart data
  const chartData = [1200, 1350, 1100, 1480, 1320, 1550, 1420];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const chartMax = 1600;
  const chartWidth = 700;
  const chartHeight = 200;
  const padding = 40;

  // Crop distribution data
  const cropData = [
    { name: 'Rice', percent: 35, color: '#a8ff3e', emoji: '🌾' },
    { name: 'Wheat', percent: 20, color: '#64b4ff', emoji: '🌿' },
    { name: 'Cotton', percent: 18, color: '#ffd700', emoji: '☁️' },
    { name: 'Maize', percent: 15, color: '#ff8c42', emoji: '🌽' },
    { name: 'Others', percent: 12, color: '#c864ff', emoji: '🌱' }
  ];

  // Stats data
  const stats = [
    { icon: '🌾', value: '24', label: 'predictions made', trend: '↑ 12% this week', trendColor: '#a8ff3e' },
    { icon: '✅', value: '94%', label: 'model accuracy', trend: '↑ 2% improvement', trendColor: '#a8ff3e' },
    { icon: '🌱', value: 'Rice', label: 'most predicted', trend: '8 predictions', trendColor: '#a8ff3e' },
    { icon: '📍', value: 'Nellore', label: 'primary location', trend: 'Andhra Pradesh', trendColor: 'rgba(255,255,255,0.5)' }
  ];

  // Recent activity
  const activities = [
    { icon: '🌾', text: 'Rice yield predicted — 1,450 kg/acre', time: '2 hours ago' },
    { icon: '🌤️', text: 'Weather checked for Nellore', time: '5 hours ago' },
    { icon: '🌱', text: 'Cotton crop info viewed', time: 'Yesterday' },
    { icon: '💡', text: 'Drip irrigation tip saved', time: 'Yesterday' },
    { icon: '📊', text: 'Analytics viewed', time: '2 days ago' }
  ];

  useEffect(() => {
    setAnimateBars(true);
  }, []);

  // SVG line chart path
  const linePoints = chartData.map((value, i) => {
    const x = padding + (i * (chartWidth - padding * 2)) / (chartData.length - 1);
    const y = chartHeight - padding - (value / chartMax) * (chartHeight - padding * 2);
    return [x, y];
  });

  const linePath = `M ${linePoints[0][0]} ${linePoints[0][1]} ` +
    linePoints.map(([x, y], i) => i === 0 ? '' : `L ${x} ${y}`).join(' ');

  return (
    <>
      <style>{`
        body { background: #0a1628 !important; margin: 0; }
        * { box-sizing: border-box; }
      `}</style>
      <div style={{ 
        minHeight: "100vh",
        width: "100%",
        background: "#0a1628",
        backgroundImage: "linear-gradient(135deg, #0a1628 0%, #1a3a2a 50%, #0a1628 100%)",
        color: "white",
        paddingTop: "20px",
        paddingBottom: "100px",
        paddingLeft: "16px",
        paddingRight: "16px",
        boxSizing: "border-box",
        fontFamily: 'system-ui, sans-serif'
      }}>
        {/* Header */}
        <div style={{ maxWidth: '1000px', margin: '0 auto 40px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
<h1 style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 8px 0', color: 'white', opacity: 1 }}>📊 Analytics</h1>
            <p style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
              Track your farm performance
            </p>
          </div>

          {/* Time Filter */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {timeFilters.map(filter => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                style={{
                  padding: '12px 24px',
                  background: timeFilter === filter ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                  backdropFilter: timeFilter === filter ? 'none' : 'blur(20px)',
                  border: timeFilter === filter ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  color: timeFilter === filter ? '#0a1628' : 'white',
                  fontWeight: timeFilter === filter ? 'bold' : '600',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div style={{ maxWidth: '1000px', margin: '0 auto 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
          {stats.map((stat, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.07)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '20px',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '4px', color: 'white' }}>{stat.value}</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>{stat.label}</div>
              <div style={{ fontSize: '0.8rem', color: stat.trendColor }}>{stat.trend}</div>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Yield Chart - Full Width */}
          <div style={{
            width: "100%",
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '24px',
            display: 'block',
            overflow: 'hidden'
          }}>
            <div style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '20px', color: 'white' }}>📈 Yield Trend (kg/acre)</h2>
              <svg width="100%" height="220" viewBox="0 0 700 200" preserveAspectRatio="none">
                {/* Grid lines */}
                {[1000, 1200, 1400, 1600].map(y => {
                  const gridY = 40 + chartHeight - padding - (y / chartMax) * (chartHeight - padding * 2);
                  return (
                    <g key={y}>
                      <line x1="40" y1={gridY} x2={chartWidth - 40} y2={gridY} stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                      <text x="10" y={gridY + 4} fill="rgba(255,255,255,0.5)" fontSize="12">{y}</text>
                    </g>
                  );
                })}

                {/* X axis labels */}
                {days.map((day, i) => {
                  const x = padding + (i * (chartWidth - padding * 2)) / (days.length - 1);
                  return (
                    <text 
                      key={day} 
                      x={x} 
                      y={chartHeight + 30} 
                      textAnchor="middle" 
                      fill="rgba(255,255,255,0.5)" 
                      fontSize="12"
                    >
                      {day}
                    </text>
                  );
                })}

                {/* Line chart - Polyline */}
                <path d={linePath} fill="none" stroke="#a8ff3e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                
                {/* Fill below line */}
                <path d={`${linePath} L ${linePoints[linePoints.length-1][0]} ${chartHeight - padding} L ${linePoints[0][0]} ${chartHeight - padding} Z`} fill="rgba(168,255,62,0.1)" stroke="none"/>
                
                {/* Data points */}
                {chartData.map((value, i) => {
                  const x = padding + (i * (chartWidth - padding * 2)) / (chartData.length - 1);
                  const y = chartHeight - padding - (value / chartMax) * (chartHeight - padding * 2);
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r="4" fill="#a8ff3e" stroke="#a8ff3e" strokeWidth="2"/>
                      <title>{days[i]}: {value} kg/acre</title>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Crop Distribution - Full Width */}
          <div style={{
            width: "100%",
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '24px',
            padding: '24px',
            marginBottom: '24px',
            overflow: 'hidden'
          }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '24px', color: 'white' }}>🌱 Crop Predictions Breakdown</h2>
            {cropData.map((crop, i) => (
              <div key={i} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                marginBottom: '16px', 
                width: '100%' 
              }}>
                <div style={{ fontSize: '1.4rem', marginRight: '12px', minWidth: '24px' }}>{crop.emoji}</div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontWeight: '500', minWidth: '60px' }}>{crop.name}</span>
                  <div style={{ 
                    flex: 1, 
                    height: '8px', 
                    background: 'rgba(255,255,255,0.1)', 
                    borderRadius: '4px', 
                    overflow: 'hidden',
                    marginLeft: '12px' 
                  }}>
                    <div style={{ 
                      height: '100%', 
                      background: crop.color, 
                      borderRadius: '4px',
                      width: animateBars ? `${crop.percent}%` : '0%',
                      transition: 'width 1s ease'
                    }} />
                  </div>
                  <span style={{ color: '#a8ff3e', fontWeight: '600', minWidth: '30px', textAlign: 'right' }}>
                    {crop.percent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Impact - Full Width */}
        <div style={{ maxWidth: '1000px', margin: '0 auto 40px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '24px',
            padding: '24px'
          }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '20px', color: 'white' }}>🌤️ Weather Impact on Yield</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { icon: '☀️', text: 'Sunny Days: Good for Cotton, Maize', impact: '↑ Yield Expected', badge: 'Positive', color: '#a8ff3e' },
                { icon: '🌧️', text: 'Rainy Days: Good for Rice, Sugarcane', impact: 'Moderate Impact', badge: 'Moderate', color: '#ffd700' },
                { icon: '🌡️', text: 'High Temp (>38°C): Heat stress risk', impact: 'Monitor crops', badge: 'Alert', color: '#ff6b6b' }
              ].map((item, i) => (
                <div key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ fontSize: '1.6rem' }}>{item.icon}</div>
                    <div>
                      <div style={{ fontWeight: '500', marginBottom: '4px' }}>{item.text}</div>
                      <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{item.impact}</div>
                    </div>
                  </div>
                  <div style={{
                    padding: '6px 12px',
                    background: item.color === '#a8ff3e' ? 'rgba(168,255,62,0.2)' : item.color === '#ffd700' ? 'rgba(255,215,0,0.2)' : 'rgba(255,107,107,0.2)',
                    color: item.color,
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    {item.badge}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity + Soil Health */}
        <div style={{ maxWidth: '1000px', margin: '0 auto 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Recent Activity */}
          <div style={{
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '24px',
            padding: '24px'
          }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '20px', color: 'white' }}>🕐 Recent Activity</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {activities.map((activity, i) => (
                <div key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  paddingBottom: '16px',
                  borderBottom: i < activities.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none'
                }}>
                  <div style={{ fontSize: '1.4rem' }}>{activity.icon}</div>
                  <div style={{ flex: 1, fontSize: '0.95rem', color: 'white' }}>{activity.text}</div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soil Health Score */}
          <div style={{
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '24px',
            padding: '24px',
            textAlign: 'center'
          }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '24px', color: 'white' }}>🌍 Soil Health Score</h2>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '24px' }}>
              <svg width="160" height="160" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8"/>
                <circle cx="80" cy="80" r="60" fill="none" stroke="#a8ff3e" strokeWidth="8" strokeLinecap="round" 
                  pathLength="0.78" pathSpacing="0.5" strokeDasharray="0 1"/>
                <text x="80" y="75" textAnchor="middle" fill="white" fontSize="32" fontWeight="bold">78</text>
                <text x="80" y="95" textAnchor="middle" fill="#a8ff3e" fontSize="14" fontWeight="600">Good</text>
              </svg>
            </div>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <div style={{
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px',
                fontSize: '0.9rem'
              }}>
                💧 pH: <span style={{ color: 'white', fontWeight: '500' }}>6.8</span>
              </div>
              <div style={{
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px',
                fontSize: '0.9rem'
              }}>
                🌿 Nitrogen: <span style={{ color: '#a8ff3e', fontWeight: '500' }}>Good</span>
              </div>
              <div style={{
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px',
                fontSize: '0.9rem'
              }}>
                🔥 Phosphorus: <span style={{ color: '#ff8c42', fontWeight: '500' }}>Medium</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

