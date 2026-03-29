'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import StatCard from '@/components/dashboard/StatCard'
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CreditCard, Plus, MoreVertical, TrendingUp, TrendingDown } from 'lucide-react'
import { toast } from 'sonner'
import '../dashboard.css'

export default function DashboardPage() {
  const { user, token, isAuthenticated } = useAuth()
  const [expenses, setExpenses] = useState([])
  const [stats, setStats] = useState({
    totalIncome: 8500,
    totalSpending: 3500,
    spendingGoal: 9254,
    totalTransactions: 17000,
  })
  const [chartData, setChartData] = useState([
    { month: 'Jan', Income: 4000, Expense: 2400 },
    { month: 'Feb', Income: 3000, Expense: 1398 },
    { month: 'Mar', Income: 2000, Expense: 9800 },
    { month: 'Apr', Income: 2780, Expense: 3908 },
    { month: 'May', Income: 1890, Expense: 4800 },
    { month: 'Jun', Income: 2390, Expense: 3800 },
  ])
  const [expenseBreakdown, setExpenseBreakdown] = useState([
    { name: 'Food', value: 30, color: '#FF6B6B' },
    { name: 'Transport', value: 25, color: '#4ECDC4' },
    { name: 'Entertainment', value: 20, color: '#45B7D1' },
    { name: 'Others', value: 25, color: '#FFA07A' },
  ])
  const [loading, setLoading] = useState(false)
  const [recentTransactions, setRecentTransactions] = useState([
    {
      id: 1,
      title: 'Dana Schultz',
      date: '22 Sep - 10 AM',
      medium: 'Visa',
      amount: 55022,
      type: 'expense',
    },
    {
      id: 2,
      title: 'Jessie Moen',
      date: '21 Sep - 10 AM',
      medium: 'Paypal',
      amount: 55022,
      type: 'income',
    },
    {
      id: 3,
      title: 'Carroll Emmerich',
      date: '20 Sep - 10 AM',
      medium: 'Payoneer',
      amount: 55022,
      type: 'expense',
    },
  ])

  useEffect(() => {
    if (isAuthenticated && token) {
      fetchDashboardData()
    }
  }, [isAuthenticated, token])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/dashboard', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setStats(data.stats || stats)
        setExpenses(data.expenses || [])
        setChartData(data.chartData || chartData)
        setRecentTransactions(data.transactions || recentTransactions)
      } else {
        console.error('Failed to fetch dashboard data')
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <DashboardLayout>
      <div className="dashboard-content">
        {/* Welcome Section */}
        <div className="welcome-section">
          <div>
            <h1 className="welcome-title">Welcome, {user?.name || 'User'} 👋</h1>
            <p className="welcome-subtitle">Here&apos;s your financial overview</p>
          </div>
          <button className="search-button">🔍 Search anything</button>
        </div>

        {/* Stats Cards Grid */}
        <div className="stats-grid">
          <StatCard
            title="Total Income"
            amount={`$${stats.totalIncome.toLocaleString()}`}
            percentage="36%"
            description="Increased form last month"
            bgColor="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          />
          <StatCard
            title="Total Spending"
            amount={`$${stats.totalSpending.toLocaleString()}`}
            percentage="75%"
            description="Increased form last month"
            bgColor="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
          />
          <StatCard
            title="Spending Goal"
            amount={`$${stats.spendingGoal.toLocaleString()}`}
            percentage="15%"
            description="Increased form last month"
            bgColor="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          />
          <StatCard
            title="Total Transactions"
            amount={`$${stats.totalTransactions.toLocaleString()}`}
            percentage="85%"
            description="Increased form last month"
            bgColor="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
          />
        </div>

        {/* Charts Section */}
        <div className="charts-section">
          {/* Assets Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Your Assets</h3>
              <div className="chart-controls">
                <div className="chart-legend">
                  <span className="legend-item income">Income</span>
                  <span className="legend-item expense">Expense</span>
                </div>
                <select className="chart-period">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFD666" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#FFD666" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="Income"
                  stroke="#4ECDC4"
                  fillOpacity={1}
                  fill="url(#colorIncome)"
                />
                <Area
                  type="monotone"
                  dataKey="Expense"
                  stroke="#FFD666"
                  fillOpacity={1}
                  fill="url(#colorExpense)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Cards Section */}
          <div className="cards-section">
            <div className="cards-header">
              <h3>My Cards</h3>
            </div>
            <div className="card-container">
              <div className="debit-card">
                <div className="card-top">
                  <span className="card-type">DEBIT CARD</span>
                  <div className="card-chip">
                    <div className="chip-lines"></div>
                  </div>
                </div>
                <div className="card-number">•••• •••• •••• 4242</div>
                <div className="card-bottom">
                  <div>
                    <p className="card-label">Cardholder</p>
                    <p className="card-name">{user?.name || 'Your Name'}</p>
                  </div>
                  <div>
                    <p className="card-label">Expiry</p>
                    <p className="card-expiry">12/24</p>
                  </div>
                  <div className="contactless">✦</div>
                </div>
              </div>
            </div>
            <button className="add-card-button">
              <Plus size={18} />
              Add new card
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          {/* Latest Transactions */}
          <div className="transactions-card">
            <div className="transactions-header">
              <h3>Latest Transaction</h3>
              <a href="/transactions" className="see-all">
                See All
              </a>
            </div>
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Medium</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <div className="transaction-title">
                        <div className="transaction-avatar">
                          {transaction.title.charAt(0)}
                        </div>
                        <span>{transaction.title}</span>
                      </div>
                    </td>
                    <td className="transaction-date">{transaction.date}</td>
                    <td>
                      <span className="transaction-medium">{transaction.medium}</span>
                    </td>
                    <td className="transaction-amount">
                      <span className={transaction.type}>
                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Transaction View Pie Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Transaction View</h3>
              <span className="total-amount">${stats.totalTransactions.toLocaleString()}</span>
            </div>
            <div className="pie-container">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="legend-container">
                <div className="growth-stat">
                  <TrendingUp size={16} className="icon-up" />
                  <span>20% Growth</span>
                </div>
              </div>
            </div>
            <div className="breakdown-list">
              {expenseBreakdown.map((item) => (
                <div key={item.name} className="breakdown-item">
                  <div
                    className="breakdown-color"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span>{item.name}</span>
                  <span className="breakdown-percent">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
