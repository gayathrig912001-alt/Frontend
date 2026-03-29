'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import '../transactions.css'

export default function TransactionsPage() {
  const { token } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [filteredTransactions, setFilteredTransactions] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTransactions()
  }, [token])

  useEffect(() => {
    filterTransactions()
  }, [transactions, searchTerm, filterType])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/transactions', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setTransactions(data.transactions || sampleTransactions)
      }
    } catch (error) {
      console.error('Error fetching transactions:', error)
      setTransactions(sampleTransactions)
    } finally {
      setLoading(false)
    }
  }

  const filterTransactions = () => {
    let filtered = transactions

    if (filterType !== 'all') {
      filtered = filtered.filter((t) => t.type === filterType)
    }

    if (searchTerm) {
      filtered = filtered.filter((t) =>
        t.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredTransactions(filtered)
  }

  const sampleTransactions = [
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
  ]

  return (
    <DashboardLayout>
      <div className="transactions-page">
        <div className="page-header">
          <div>
            <h1>Transactions</h1>
            <p>View and manage all your transactions</p>
          </div>
          <button className="export-button">
            <Download size={18} />
            Export
          </button>
        </div>

        <div className="transactions-filters">
          <div className="search-input">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Transactions</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="transactions-container">
          {loading ? (
            <div className="loading">Loading transactions...</div>
          ) : filteredTransactions.length === 0 ? (
            <div className="empty-state">
              <p>No transactions found</p>
            </div>
          ) : (
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Method</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <div className="transaction-cell">
                        {transaction.type === 'income' ? (
                          <ArrowDownLeft size={18} className="icon-income" />
                        ) : (
                          <ArrowUpRight size={18} className="icon-expense" />
                        )}
                        <span>{transaction.title}</span>
                      </div>
                    </td>
                    <td className="text-muted">{transaction.date}</td>
                    <td>
                      <span className="badge">{transaction.medium}</span>
                    </td>
                    <td className={`amount ${transaction.type}`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
