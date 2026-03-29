'use client'

import React, { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  Wallet,
  CreditCard,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  Sun,
  Moon,
} from 'lucide-react'
import './dashboard.css'

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isDark, setIsDark] = useState(false)

  const menuItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
    },
    {
      name: 'Transactions',
      href: '/transactions',
      icon: Wallet,
    },
    {
      name: 'Cards',
      href: '/cards',
      icon: CreditCard,
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: TrendingUp,
    },
  ]

  const generalItems = [
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
    },
  ]

  const isActive = (href) => pathname === href

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">💰</div>
            <span>Money T</span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="toggle-button"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu Section */}
        <div className="menu-section">
          <p className="section-title">MENU</p>
          <nav className="menu-list">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`menu-item ${isActive(item.href) ? 'active' : ''}`}
                >
                  <Icon size={20} />
                  {sidebarOpen && <span>{item.name}</span>}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* General Section */}
        <div className="menu-section">
          <p className="section-title">GENERAL</p>
          <nav className="menu-list">
            {generalItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`menu-item ${isActive(item.href) ? 'active' : ''}`}
                >
                  <Icon size={20} />
                  {sidebarOpen && <span>{item.name}</span>}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Pro Banner */}
        {sidebarOpen && (
          <div className="pro-banner">
            <h4>Switch to Pro</h4>
            <p>Unlock advanced analytics, unlimited objects, and priority support to take your workflow to the next level.</p>
          </div>
        )}

        {/* Logout Button */}
        <button onClick={logout} className="logout-button">
          <LogOut size={20} />
          {sidebarOpen && <span>Log out</span>}
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="top-bar">
          <div className="left-section">
            <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu size={24} />
            </button>
            <div className="search-box">
              <Search size={20} />
              <input type="text" placeholder="Search anything" />
            </div>
          </div>

          <div className="right-section">
            <button className="icon-button" title="Notifications">
              <Bell size={20} />
            </button>
            <button
              className="icon-button"
              onClick={() => setIsDark(!isDark)}
              title="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="user-avatar">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'user'}`}
                alt="User avatar"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        {children}
      </main>
    </div>
  )
}
