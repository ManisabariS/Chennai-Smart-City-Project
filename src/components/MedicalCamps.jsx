import { useState } from 'react'

const MedicalCamps = () => {
  const [formData, setFormData] = useState({
    date: '26/08/2025',
    time: '22:04',
    zone: '',
    division: '',
    place: '',
    campType: 'Static',
    doctorCount: '',
    paramedicCount: '',
    patientsCount: ''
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
        <h2>Medical Camps</h2>
        <h3>Medical Camps History</h3>
        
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
              <label>Camp Type</label>
              <select
                name="campType"
                value={formData.campType}
                onChange={handleChange}
              >
                <option value="Static">Static</option>
                <option value="Mobile">Mobile</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <label>No. of Doctors</label>
              <input
                type="number"
                name="doctorCount"
                value={formData.doctorCount}
                onChange={handleChange}
              />
            </div>
            <div className="form-col">
              <label>No. of Paramedics</label>
              <input
                type="number"
                name="paramedicCount"
                value={formData.paramedicCount}
                onChange={handleChange}
              />
            </div>
            <div className="form-col">
              <label>No. of Patients Treated</label>
              <input
                type="number"
                name="patientsCount"
                value={formData.patientsCount}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <button type="submit" className="save-btn">Save</button>
        </form>
      </div>
      
      <div className="form-container">
        <h3>Medical Camps History</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Sl</th>
              <th>Date</th>
              <th>Time</th>
              <th>Zone</th>
              <th>Division</th>
              <th>Place</th>
              <th>Camp Type</th>
              <th>Doctors</th>
              <th>Paramedics</th>
              <th>Patients Treated</th>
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

export default MedicalCamps