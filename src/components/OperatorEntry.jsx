// src/components/OperatorEntry.jsx
const OperatorEntry = () => {
  return (
    <div className="form-container">
      <h2>Onepage</h2>
      <h3>OPERATOR ENTRY</h3>
      
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" /> Subway Status
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" checked readOnly /> IMD Rainfall
        </label>
      </div>
      
      <h4>ENTRY</h4>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" checked readOnly /> Water Stagnation
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" checked readOnly /> Tree Fallen
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" checked readOnly /> Shelter
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" /> Food Distribution
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" /> JCB / Poolain
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" /> Motor Pump
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" /> Medical Camp
        </label>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input type="checkbox" /> Boat Deployment
        </label>
      </div>
    </div>
  )
}

export default OperatorEntry