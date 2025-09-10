import { useState } from 'react'

const BoatDeployment = () => {
  const [formData, setFormData] = useState({
    date: '26/08/2025',
    time: '22:04',
    zone: '',
    division: '',
    place: '',
    boatType: 'Rubber',
    count: '',
    status: 'Deployed',
    waterLevel: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Data saved successfully!')
  }

  return (
    <div>
      <div className="form-container">
        <h2>Boat Deployment</h2>
        <h3>Boat Deployment History</h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-col">
              <label>Date *</label>
              <input
                type="text"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-col">
              <label>Time *</label>
              <input
                type="text"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-col">
              <label>Zone *</label>
              <select
                name="zone"
                value={formData.zone}
                onChange={handleChange}
                required
              >
                <option value="">Select Zone</option>
                <option value="Z1">Zone 1</option>
                <option value="Z2">Zone 2</option>
                <option value="Z3">Zone 3</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>Division</label>
              <select
                name="division"
                value={formData.division}
                onChange={handleChange}
              >
                <option value="">Select Division</option>
                <option value="D1">Division 1</option>
                <option value="D2">Division 2</option>
                <option value="D3">Division 3</option>
              </select>
            </div>
            <div className="form-col">
              <label>Place</label>
              <input
                type="text"
                name="place"
                value={formData.place}
                onChange={handleChange}
              />
            </div>
            <div className="form-col">
              <label>Boat Type</label>
              <select
                name="boatType"
                value={formData.boatType}
                onChange={handleChange}
              >
                <option value="Rubber">Rubber</option>
                <option value="Fiber">Fiber</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>Count</label>
              <input
                type="number"
                name="count"
                value={formData.count}
                onChange={handleChange}
              />
            </div>
            <div className="form-col">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Deployed">Deployed</option>
                <option value="Standby">Standby</option>
              </select>
            </div>
            <div className="form-col">
              <label>Water Level (Ft)</label>
              <input
                type="text"
                name="waterLevel"
                value={formData.waterLevel}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <button type="submit" className="save-btn">Save</button>
        </form>
      </div>
      
      <div className="form-container">
        <h3>Boat Deployment History</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Sl</th>
              <th>Date</th>
              <th>Time</th>
              <th>Zone</th>
              <th>Division</th>
              <th>Place</th>
              <th>Boat Type</th>
              <th>Count</th>
              <th>Status</th>
              <th>Water Level (Ft)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="10" className="no-data">No data available</td>
            </tr>
          </tbody>
        </table>
        <div className="table-nav">
          <button className="nav-btn" disabled>Previous</button>
          <button className="nav-btn">Next</button>
        </div>
      </div>
    </div>
  )
}

export default BoatDeployment