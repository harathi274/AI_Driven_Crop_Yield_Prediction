import { useState } from 'react';

const cropsData = [
  { name: 'Rice', emoji: '🌾', category: 'Cereals', season: 'Kharif (June-Nov)', soil: 'Clay/Loamy', water: 'High', temp: '20-35°C', tips: 'Maintain 2-5cm water level, use SRI method' },
  { name: 'Wheat', emoji: '🌿', category: 'Cereals', season: 'Rabi (Nov-Apr)', soil: 'Loamy', water: 'Medium', temp: '10-25°C', tips: 'Sow at right time, avoid waterlogging' },
  { name: 'Cotton', emoji: '☁️', category: 'Cash Crops', season: 'Kharif (May-Oct)', soil: 'Black/Loamy', water: 'Medium', temp: '25-35°C', tips: 'Deep ploughing, use BT cotton varieties' },
  { name: 'Sugarcane', emoji: '🎋', category: 'Cash Crops', season: 'Year round', soil: 'Loamy', water: 'High', temp: '25-38°C', tips: 'Ratoon management, drip irrigation' },
  { name: 'Maize', emoji: '🌽', category: 'Cereals', season: 'Kharif/Rabi', soil: 'Well-drained Loamy', water: 'Medium', temp: '18-32°C', tips: 'Intercropping with soybean recommended' },
  { name: 'Tomato', emoji: '🍅', category: 'Vegetables', season: 'Oct-Feb', soil: 'Sandy Loam', water: 'Medium', temp: '15-30°C', tips: 'Stake plants, watch for blight disease' },
  { name: 'Onion', emoji: '🧅', category: 'Vegetables', season: 'Rabi (Oct-Jan)', soil: 'Loamy', water: 'Low-Medium', temp: '13-24°C', tips: 'Avoid excess nitrogen, cure before storage' },
  { name: 'Groundnut', emoji: '🥜', category: 'Cash Crops', season: 'Kharif (Jun-Sep)', soil: 'Sandy Loam', water: 'Low-Medium', temp: '25-30°C', tips: 'Gypsum application at flowering stage' },
  { name: 'Soybean', emoji: '🫘', category: 'Pulses', season: 'Kharif (Jun-Sep)', soil: 'Well-drained Clay Loam', water: 'Medium', temp: '20-30°C', tips: 'Rhizobium seed treatment before sowing' },
  { name: 'Chilli', emoji: '🌶️', category: 'Vegetables', season: 'Year round', soil: 'Sandy Loam', water: 'Medium', temp: '20-30°C', tips: 'Drip irrigation, mulching reduces weeds' },
  { name: 'Turmeric', emoji: '🟡', category: 'Cash Crops', season: 'Kharif (May-Nov)', soil: 'Loamy/Clay Loam', water: 'Medium', temp: '20-35°C', tips: 'Raised beds, shade during summer' },
  { name: 'Chickpea', emoji: '🫛', category: 'Pulses', season: 'Rabi (Oct-Mar)', soil: 'Sandy Loam', water: 'Low', temp: '15-25°C', tips: 'Tolerates drought, avoid excess moisture' }
];

const getCategoryColor = (category) => {
  const colors = {
    'Cereals': { bg: 'rgba(168,255,62,0.15)', color: '#a8ff3e' },
    'Vegetables': { bg: 'rgba(255,100,100,0.15)', color: '#ff6464' },
    'Cash Crops': { bg: 'rgba(255,200,0,0.15)', color: '#ffc800' },
    'Pulses': { bg: 'rgba(100,200,255,0.15)', color: '#64c8ff' }
  };
  return colors[category] || { bg: 'rgba(255,255,255,0.1)', color: 'white' };
};

export default function CropLibrary() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [expandedCrop, setExpandedCrop] = useState(null);

  const filters = ['All', 'Cereals', 'Vegetables', 'Cash Crops', 'Pulses'];

  const filteredCrops = cropsData.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || crop.category === filter;
    return matchesSearch && matchesFilter;
  });

  const toggleCrop = (name) => {
    setExpandedCrop(expandedCrop === name ? null : name);
  };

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
        <h1 style={{ fontSize: '2.8rem', fontWeight: 'bold', margin: '0 0 8px 0' }}>🌱 Crop Library</h1>
        <p style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px 0' }}>
          Complete farming guide for every crop
        </p>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search crops..."
          style={{
            width: '100%',
            maxWidth: '500px',
            padding: '16px 20px',
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '16px',
            color: 'white',
            fontSize: '1.1rem',
            outline: 'none',
            marginBottom: '24px'
          }}
          onFocus={(e) => e.target.style.borderColor = '#a8ff3e'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
        />

        {/* Filter Buttons */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {filters.map(cat => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '10px 20px',
                  background: isActive ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                  backdropFilter: isActive ? 'none' : 'blur(20px)',
                  border: isActive ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  color: isActive ? '#0a1628' : 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.95rem'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crop Grid */}
      <div style={{ 
        maxWidth: '900px', margin: '0 auto',
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '24px' 
      }}>
        {filteredCrops.map((crop, index) => {
          const expanded = expandedCrop === crop.name;
          const catColor = getCategoryColor(crop.category);
          
          return (
            <div key={index} style={{ cursor: 'pointer' }} onClick={() => toggleCrop(crop.name)}>
              <div style={{
                background: 'rgba(255,255,255,0.07)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '20px',
                padding: '24px',
                transition: 'all 0.3s ease'
              }}>
                {/* Header Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                  <div style={{ fontSize: '2rem' }}>{crop.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '1.6rem', fontWeight: 'bold', marginBottom: '4px' }}>
                      {crop.name}
                    </div>
                    <div style={{
                      padding: '4px 12px',
                      background: catColor.bg,
                      color: catColor.color,
                      borderRadius: '12px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      display: 'inline-block'
                    }}>
                      {crop.category}
                    </div>
                  </div>
                </div>

                {/* Info Chips */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: expanded ? '20px' : '0', flexWrap: 'wrap' }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '8px 12px',
                    fontSize: '0.9rem',
                    color: 'rgba(255,255,255,0.7)'
                  }}>
                    🌡️ {crop.temp}
                  </div>
                  <div style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '8px 12px',
                    fontSize: '0.9rem',
                    color: 'rgba(255,255,255,0.7)'
                  }}>
                    💧 {crop.water}
                  </div>
                  <div style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '8px 12px',
                    fontSize: '0.9rem',
                    color: 'rgba(255,255,255,0.7)'
                  }}>
                    🗓️ {crop.season}
                  </div>
                </div>

                {/* Expanded Details */}
                {expanded && (
                  <div style={{ 
                    marginTop: '20px', 
                    paddingTop: '20px', 
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    animation: 'slideDown 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', flexWrap: 'wrap' }}>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>
                        🌍 Soil: <span style={{ color: 'white', fontWeight: '500' }}>{crop.soil}</span>
                      </div>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                      💡 <strong>Tips:</strong> {crop.tips}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredCrops.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          color: 'rgba(255,255,255,0.5)', 
          marginTop: '60px', 
          fontSize: '1.2rem' 
        }}>
          No crops found matching your search or filter
        </div>
      )}

      <style jsx>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

