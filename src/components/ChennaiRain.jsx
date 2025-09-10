// src/components/ChennaiRain.jsx
import { useState } from 'react'

const ChennaiRain = () => {
  const [formData, setFormData] = useState({
    date: '26/08/2025',
    time: '22:04',
    station: '',
    rainfall: ''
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
        <h2>Chennai Rain</h2>
        <h3>Rainfall Data Entry</h3>
        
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
              <label>Station *</label>
              <select
                name="station"
                value={formData.station}
                onChange={handleChange}
                required
              >
                <option value="">Select Station</option>
                <option value="Station1">Station 1</option>
                <option value="Station2">Station 2</option>
                <option value="Station3">Station 3</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>Rainfall (mm)</label>
              <input
                type="text"
                name="rainfall"
                value={formData.rainfall}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <button type="submit" className="save-btn">Save</button>
        </form>
      </div>
      
      <div className="form-container">
        <h3>Rainfall History</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Sl</th>
              <th>Date</th>
              <th>Time</th>
              <th>Station</th>
              <th>Rainfall (mm)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="5" className="no-data">No data available</td>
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

export default ChennaiRain