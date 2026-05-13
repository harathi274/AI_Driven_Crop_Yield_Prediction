import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function History() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'This Week', 'This Month', 'High Yield', 'Low Yield'];

  // Mock data
  const mockHistory = [
    {
      id: 1,
      date: '2024-12-10 14:30',
      crop: 'Rice',
      region: 'Nellore, AP',
      yield: 4.2,
      unit: 't/ha'
    },
    {
      id: 2,
      date: '2024-12-09 10:15',
      crop: 'Cotton',
      region: 'Warangal, TS',
      yield: 2.8,
      unit: 't/ha'
    },
    {
      id: 3,
      date: '2024-12-08 16:45',
      crop: 'Maize',
      region: 'Guntur, AP',
      yield: 3.9,
      unit: 't/ha'
    },
    {
      id: 4,
      date: '2024-12-07 09:20',
      crop: 'Wheat',
      region: 'Hyderabad, TS',
      yield: 1.8,
      unit: 't/ha'
    },
    {
      id: 5,
      date: '2024-12-06 11:10',
      crop: 'Sugarcane',
      region: 'Vijayawada, AP',
      yield: 5.1,
      unit: 't/ha'
    }
  ];

  const getBadgeColor = (yieldValue) => {
    if (yieldValue >= 3.5) return '#a8ff3e';
    if (yieldValue >= 2) return '#fbbf24';
    return '#ef4444';
  };

  const getBadgeText = (yieldValue) => {
    if (yieldValue >= 3.5) return 'Good';
    if (yieldValue >= 2) return 'Moderate';
    return 'Low';
  };

  const filteredHistory = mockHistory.filter(item => {
    const matchesSearch = item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.region.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    switch (activeFilter) {
      case 'High Yield':
        return item.yield >= 3.5;
      case 'Low Yield':
        return item.yield < 2;
      case 'This Week':
        return true; // Mock data is recent
      case 'This Month':
        return true;
      default:
        return true;
    }
  });

  const exportCSV = () => {
    const headers = ['Date', 'Crop', 'Region', 'Yield', 'Unit'];
    const rows = filteredHistory.map(item => [
      item.date,
      item.crop,
      item.region,
      item.yield,
      item.unit
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `crop_history_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <style>{`body { background: #0a1628 !important; margin: 0; }`}</style>
      <div style={{
        background: "linear-gradient(135deg, #0a1628 0%, #1a3a2a 50%, #0a1628 100%)",
        minHeight: "100vh",
        color: "white",
        padding: "20px 16px 100px 16px",
        boxSizing: "border-box",
        fontFamily: 'system-ui, sans-serif'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Header */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start', 
            marginBottom: '30px', 
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            <div>
              <h1 style={{ 
                fontSize: '2.5rem', 
                fontWeight: '800', 
                margin: '0 0 8px 0',
                color: 'white' 
              }}>
                📜 Prediction History
              </h1>
              <p style={{ 
                margin: 0, 
                color: 'rgba(255,255,255,0.6)',
                fontSize: '1.1rem' 
              }}>
                {filteredHistory.length} predictions found
              </p>
            </div>
            <button 
              onClick={exportCSV}
              style={{
                background: 'rgba(168,255,62,0.15)',
                border: '1px solid #a8ff3e',
                color: '#a8ff3e',
                padding: '12px 24px',
                borderRadius: '25px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                whiteSpace: 'nowrap'
              }}
              disabled={filteredHistory.length === 0}
            >
              📥 Export CSV
            </button>
          </div>

          {/* Search */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{
              position: 'relative',
              maxWidth: '400px'
            }}>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="🔍 Search crop or region..."
                style={{
                  width: '100%',
                  padding: '14px 20px 14px 48px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  color: 'white',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          {/* Filters */}
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            flexWrap: 'wrap', 
            marginBottom: '32px' 
          }}>
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                style={{
                  padding: '10px 20px',
                  background: activeFilter === filter ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                  border: activeFilter === filter ? '1px solid #a8ff3e' : '1px solid rgba(255,255,255,0.15)',
                  color: activeFilter === filter ? '#0a1628' : 'white',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: activeFilter === filter ? '700' : '500',
                  fontSize: '0.95rem',
                  backdropFilter: 'blur(20px)'
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* History Cards */}
          {filteredHistory.length === 0 ? (
            <div style={{ 
              background: 'rgba(255,255,255,0.07)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '24px',
              padding: '60px 40px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '24px' }}>📜</div>
              <h2 style={{ 
                fontSize: '1.8rem', 
                fontWeight: '700', 
                margin: '0 0 16px 0',
                color: 'white'
              }}>
                No predictions yet
              </h2>
              <p style={{ 
                margin: '0 0 32px 0',
                color: 'rgba(255,255,255,0.6)',
                fontSize: '1.1rem' 
              }}>
                Make your first crop yield prediction to see history here
              </p>
              <button 
                onClick={() => navigate('/predict')}
                style={{
                  background: 'linear-gradient(135deg, #a8ff3e, #22c55e)',
                  color: '#0a1628',
                  fontWeight: '700',
                  padding: '16px 32px',
                  borderRadius: '25px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  boxShadow: '0 8px 32px rgba(168,255,62,0.3)',
                  backdropFilter: 'blur(20px)'
                }}
              >
                🚀 Start Predicting
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '20px' }}>
              {filteredHistory.map(item => (
                <div key={item.id} style={{
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '24px',
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                }}>
                  <div style={{ fontSize: '2rem', minWidth: '60px' }}>📊</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '4px', color: 'white' }}>
                      {item.crop}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', marginBottom: '8px' }}>
                      {item.region}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '1.6rem', fontWeight: '700', color: 'white' }}>
                        {item.yield.toFixed(1)}
                      </span>
                      <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
                        {item.unit}
                      </span>
                      <div style={{
                        padding: '6px 12px',
                        background: getBadgeColor(item.yield),
                        color: item.yield >= 3.5 ? '#0a1628' : 'white',
                        borderRadius: '16px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {getBadgeText(item.yield)}
                      </div>
                    </div>
                  </div>
                  <div style={{ 
                    fontSize: '0.85rem', 
                    color: 'rgba(255,255,255,0.5)',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.date}
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredHistory.length > 0 && (
            <div style={{
              background: 'rgba(255,255,255,0.07)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '24px',
              padding: '20px',
              textAlign: 'center',
              marginTop: '32px'
            }}>
              <button 
                onClick={exportCSV}
                style={{
                  background: '#a8ff3e',
                  color: '#0a1628',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '25px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  fontSize: '1.1rem'
                }}
              >
                📥 Download Full History (CSV)
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default History;

