// src/components/WaterStagnation.jsx
import { useState } from 'react'

const WaterStagnation = () => {
  const [formData, setFormData] = useState({
    date: '26/08/2025',
    time: '22:04',
    zone: '',
    division: '',
    place: '',
    waterLevel: '',
    pumpAvailability: 'Yes',
    noOfPumps: '',
    status: 'Not Cleaned',
    clearedDate: '',
    clearedTime: '',
    remarks: '',
    noOfDays: ''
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
        <h2>Abstract</h2>
        <h3>Water Stagnation</h3>
        <h4>Water Stagnation History</h4>
        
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
              <label>Water level(Ft)</label>
              <input
                type="text"
                name="waterLevel"
                value={formData.waterLevel}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>Pump Availability</label>
              <select
                name="pumpAvailability"
                value={formData.pumpAvailability}
                onChange={handleChange}
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <div className="form-col">
              <label>No of Pumps</label>
              <input
                type="number"
                name="noOfPumps"
                value={formData.noOfPumps}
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
                <option value="Not Cleaned">Not Cleaned</option>
                <option value="Cleaned">Cleaned</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>Cleared Date</label>
              <input
                type="date"
                name="clearedDate"
                value={formData.clearedDate}
                onChange={handleChange}
              />
            </div>
            <div className="form-col">
              <label>Cleared Time</label>
              <input
                type="time"
                name="clearedTime"
                value={formData.clearedTime}
                onChange={handleChange}
              />
            </div>
            <div className="form-col">
              <label>Remarks</label>
              <input
                type="text"
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>No of Days Water Stagnated</label>
              <input
                type="number"
                name="noOfDays"
                value={formData.noOfDays}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <button type="submit" className="save-btn">Save</button>
        </form>
      </div>
      
      <div className="form-container">
        <h3>Water Stagnation History</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Sl</th>
              <th>Date</th>
              <th>Time</th>
              <th>Zone</th>
              <th>Division</th>
              <th>Place</th>
              <th>Water Level(F)</th>
              <th>Pump Availability</th>
              <th>No of Pumps</th>
              <th>Water Stagnated</th>
              <th>Cleared Date</th>
              <th>Cleared Time</th>
              <th>Is Cleared</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="14" className="no-data">No data available</td>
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

export default WaterStagnation