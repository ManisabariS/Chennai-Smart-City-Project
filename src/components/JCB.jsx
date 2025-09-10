// src/components/JCB.jsx
import { useState } from 'react'

const JCB = () => {
  const [formData, setFormData] = useState({
    date: '26/08/2023',
    time: 'Z2.03',
    zone: '',
    division: '',
    place: '',
    machineType: 'JCB',
    count: '',
    ownership: 'BCC',
    status: 'Running',
    natureOfWork: ''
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
    // In a real app, this would send data to the backend
    console.log('Form submitted:', formData)
    alert('Data saved successfully!')
  }

  return (
    <div>
      <div className="form-container">
        <h2>JCB / Pocian</h2>
        <h3>JCB / Pocian History</h3>
        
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
              <label>Machine Type</label>
              <select
                name="machineType"
                value={formData.machineType}
                onChange={handleChange}
              >
                <option value="JCB">JCB</option>
                <option value="Poclain">Poclain</option>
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
              <label>Ownership</label>
              <select
                name="ownership"
                value={formData.ownership}
                onChange={handleChange}
              >
                <option value="BCC">BCC</option>
                <option value="Private">Private</option>
              </select>
            </div>
            <div className="form-col">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Running">Running</option>
                <option value="Stopped">Stopped</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>Nature of Work</label>
              <input
                type="text"
                name="natureOfWork"
                value={formData.natureOfWork}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <button type="submit" className="save-btn">Save</button>
        </form>
      </div>
      
      <div className="form-container">
        <h3>JCB / Pocian History</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Sl</th>
              <th>Date</th>
              <th>Time</th>
              <th>Zone</th>
              <th>Division</th>
              <th>Place</th>
              <th>Machine Type</th>
              <th>Count</th>
              <th>Ownership</th>
              <th>Status</th>
              <th>Nature of Work</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="11" className="no-data">No data available</td>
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

export default JCB