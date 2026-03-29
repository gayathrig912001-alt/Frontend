import React from 'react'
import { TrendingUp } from 'lucide-react'
import './stat-card.css'

export default function StatCard({ title, amount, percentage, description, bgColor }) {
  return (
    <div
      className="stat-card"
      style={{
        background: bgColor,
      }}
    >
      <div className="stat-header">
        <h3>{title}</h3>
        <button className="stat-menu">⋮</button>
      </div>
      
      <div className="stat-content">
        <div className="stat-amount">{amount}</div>
        <div className="stat-footer">
          <span className="stat-percentage">
            <TrendingUp size={16} />
            {percentage}
          </span>
          <span className="stat-description">{description}</span>
        </div>
      </div>
    </div>
  )
}
