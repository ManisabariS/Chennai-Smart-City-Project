// src/components/Dashboard.jsx
import { useState } from 'react'
import OperatorEntry from './OperatorEntry'
import Verification from './Verification'
import WaterStagnation from './WaterStagnation'
import TreeFallen from './TreeFallen'
import JCB from './JCB'
import MotorPumps from './MotorPumps'
import MedicalCamps from './MedicalCamps'
import BoatDeployment from './BoatDeployment'
import ChennaiRain from './ChennaiRain'

const Dashboard = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState('verification')

  const renderSection = () => {
    switch(activeSection) {
      case 'operator':
        return <OperatorEntry />
      case 'verification':
        return <Verification />
      case 'water-stagnation':
        return <WaterStagnation />
      case 'tree-fallen':
        return <TreeFallen />
      case 'jcb':
        return <JCB />
      case 'motor-pumps':
        return <MotorPumps />
      case 'medical-camps':
        return <MedicalCamps />
      case 'boat-deployment':
        return <BoatDeployment />
      case 'chennai-rain':
        return <ChennaiRain />
      default:
        return <Verification />
    }
  }

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Onepage</h2>
        <ul>
          <li onClick={() => setActiveSection('operator')}>OPERATOR ENTRY</li>
          <li onClick={() => setActiveSection('verification')}>Verification</li>
          <li onClick={() => setActiveSection('water-stagnation')}>Water Stagnation</li>
          <li onClick={() => setActiveSection('tree-fallen')}>Tree Fallen</li>
          <li onClick={() => setActiveSection('jcb')}>JCB / Pocian</li>
          <li onClick={() => setActiveSection('motor-pumps')}>Motor Pumps</li>
          <li onClick={() => setActiveSection('medical-camps')}>Medical Camps</li>
          <li onClick={() => setActiveSection('boat-deployment')}>Boat Deployment</li>
          <li onClick={() => setActiveSection('chennai-rain')}>Chennai Rain</li>
        </ul>
      </div>
      <div className="main-content">
        <div className="header">
          <h1>nepage.cscl.co.in</h1>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
        {renderSection()}
      </div>
    </div>
  )
}

export default Dashboard