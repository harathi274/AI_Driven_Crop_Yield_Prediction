import { useLocation, useNavigate } from 'react-router-dom'

function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const result = location.state?.result

  if (!result) {
    return (
      <div className="text-center">
        <h1 className="page-title">No Result</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>No prediction data found.</p>
        <button className="btn btn-primary mt-2" onClick={() => navigate('/predict')}>
          Make a Prediction
        </button>
      </div>
    )
  }

  const { predicted_yield, yield_unit, confidence, recommendations, input_summary } = result

  return (
    <div>
      <h1 className="page-title">Prediction Result</h1>

      <div className="card" style={{ textAlign: 'center', background: 'var(--color-primary-light)' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>Predicted Yield</div>
        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)' }}>
          {Math.round(predicted_yield).toLocaleString()}
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{yield_unit || 'kg per hectare'}</div>
        {confidence && (
          <div className="badge badge-success mt-1" style={{ fontSize: '0.8rem' }}>
            Confidence: {(confidence * 100).toFixed(1)}%
          </div>
        )}
      </div>

      {input_summary && (
        <div className="card mt-2">
          <h3 style={{ fontSize: '0.95rem', marginBottom: 10 }}>Input Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.85rem' }}>
            {Object.entries(input_summary).map(([k, v]) => (
              <div key={k}>
                <span style={{ color: 'var(--color-text-muted)' }}>{k}:</span>{' '}
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      {recommendations && recommendations.length > 0 && (
        <div className="card mt-2">
          <h3 style={{ fontSize: '0.95rem', marginBottom: 10 }}>Recommendations</h3>
          <ul style={{ paddingLeft: 18, fontSize: '0.85rem', lineHeight: 1.6 }}>
            {recommendations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: 'flex', gap: '12px', marginTop: 16 }}>
        <button className="btn btn-outline" onClick={() => navigate('/predict')} style={{ flex: 1 }}>
          New Prediction
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/history')} style={{ flex: 1 }}>
          View History
        </button>
      </div>
    </div>
  )
}

export default Result

