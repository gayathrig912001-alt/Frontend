'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Calendar, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import '../analytics.css'

export default function AnalyticsPage() {
  const { token } = useAuth()
  const [period, setPeriod] = useState('monthly')
  const [loading, setLoading] = useState(false)

  const chartData = [
    { month: 'Jan', income: 4000, expense: 2400, profit: 1600 },
    { month: 'Feb', income: 3000, expense: 1398, profit: 1602 },
    { month: 'Mar', income: 2000, expense: 9800, profit: -7800 },
    { month: 'Apr', income: 2780, expense: 3908, profit: -1128 },
    { month: 'May', income: 1890, expense: 4800, profit: -2910 },
    { month: 'Jun', income: 2390, expense: 3800, profit: -1410 },
  ]

  const expenseBreakdown = [
    { name: 'Food & Dining', value: 30, color: '#FF6B6B' },
    { name: 'Transport', value: 25, color: '#4ECDC4' },
    { name: 'Entertainment', value: 20, color: '#45B7D1' },
    { name: 'Utilities', value: 15, color: '#FFA07A' },
    { name: 'Others', value: 10, color: '#95E1D3' },
  ]

  const incomeBreakdown = [
    { name: 'Salary', value: 70, color: '#43E97B' },
    { name: 'Freelance', value: 20, color: '#38F9D7' },
    { name: 'Investments', value: 10, color: '#FA8231' },
  ]

  const stats = [
    {
      label: 'Total Income',
      value: '$45,290',
      change: '+12%',
      icon: TrendingUp,
      color: 'green',
    },
    {
      label: 'Total Expenses',
      value: '$28,450',
      change: '+8%',
      icon: TrendingDown,
      color: 'red',
    },
    {
      label: 'Net Savings',
      value: '$16,840',
      change: '+15%',
      icon: DollarSign,
      color: 'blue',
    },
  ]

  useEffect(() => {
    fetchAnalyticsData()
  }, [period, token])

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true)
      const response = await fetch(
        `http://localhost:8080/api/analytics?period=${period}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        }
      )

      if (response.ok) {
        const data = await response.json()
        console.log('Analytics data:', data)
      }
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="analytics-page">
        <div className="page-header">
          <div>
            <h1>Analytics</h1>
            <p>Detailed financial insights and trends</p>
          </div>
          <div className="period-selector">
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className={`stat-item stat-${stat.color}`}>
                <div className="stat-icon">
                  <Icon size={24} />
                </div>
                <div className="stat-info">
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-change">{stat.change}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          {/* Income vs Expenses */}
          <div className="chart-card full-width">
            <h3>Income vs Expenses Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#43E97B"
                  strokeWidth={2}
                  dot={{ fill: '#43E97B', r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="#FF6B6B"
                  strokeWidth={2}
                  dot={{ fill: '#FF6B6B', r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#45B7D1"
                  strokeWidth={2}
                  dot={{ fill: '#45B7D1', r: 5 }}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Expense Breakdown */}
          <div className="chart-card">
            <h3>Expense Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={expenseBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {expenseBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="legend-list">
              {expenseBreakdown.map((item) => (
                <div key={item.name} className="legend-item">
                  <div
                    className="legend-color"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span>{item.name}</span>
                  <span className="legend-value">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Income Breakdown */}
          <div className="chart-card">
            <h3>Income Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={incomeBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {incomeBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="legend-list">
              {incomeBreakdown.map((item) => (
                <div key={item.name} className="legend-item">
                  <div
                    className="legend-color"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span>{item.name}</span>
                  <span className="legend-value">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Comparison */}
          <div className="chart-card full-width">
            <h3>Monthly Comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="income" fill="#43E97B" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expense" fill="#FF6B6B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
