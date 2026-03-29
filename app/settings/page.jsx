'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { Bell, Lock, User, Globe, Save, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'
import '../settings.css'

export default function SettingsPage() {
  const { user, token } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Profile state
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    country: '',
    currency: 'USD',
  })

  // Notifications state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    weeklyReport: true,
    monthlyReport: true,
  })

  // Security state
  const [security, setSecurity] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  // Preferences state
  const [preferences, setPreferences] = useState({
    theme: 'light',
    language: 'en',
    timezone: 'UTC',
    twoFactorAuth: false,
  })

  useEffect(() => {
    loadSettings()
  }, [token])

  const loadSettings = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/settings', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setProfile((prev) => ({ ...prev, ...data.profile }))
        setNotifications((prev) => ({ ...prev, ...data.notifications }))
        setPreferences((prev) => ({ ...prev, ...data.preferences }))
      }
    } catch (error) {
      console.error('Error loading settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target
    setNotifications((prev) => ({ ...prev, [name]: checked }))
  }

  const handleSecurityChange = (e) => {
    const { name, value } = e.target
    setSecurity((prev) => ({ ...prev, [name]: value }))
  }

  const handlePreferenceChange = (e) => {
    const { name, value } = e.target
    setPreferences((prev) => ({ ...prev, [name]: value }))
  }

  const saveProfile = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/settings/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      })

      if (response.ok) {
        toast.success('Profile updated successfully')
      } else {
        toast.error('Failed to update profile')
      }
    } catch (error) {
      toast.error('Error updating profile')
    } finally {
      setLoading(false)
    }
  }

  const saveNotifications = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/settings/notifications', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(notifications),
      })

      if (response.ok) {
        toast.success('Notification preferences updated')
      } else {
        toast.error('Failed to update notifications')
      }
    } catch (error) {
      toast.error('Error updating notifications')
    } finally {
      setLoading(false)
    }
  }

  const changePassword = async () => {
    if (security.newPassword !== security.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    if (security.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/settings/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          oldPassword: security.oldPassword,
          newPassword: security.newPassword,
        }),
      })

      if (response.ok) {
        toast.success('Password changed successfully')
        setSecurity({ oldPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        toast.error('Failed to change password')
      }
    } catch (error) {
      toast.error('Error changing password')
    } finally {
      setLoading(false)
    }
  }

  const savePreferences = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8080/api/settings/preferences', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(preferences),
      })

      if (response.ok) {
        toast.success('Preferences updated successfully')
      } else {
        toast.error('Failed to update preferences')
      }
    } catch (error) {
      toast.error('Error updating preferences')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="settings-page">
        <div className="page-header">
          <h1>Settings</h1>
          <p>Manage your account and preferences</p>
        </div>

        <div className="settings-container">
          {/* Tabs */}
          <div className="settings-tabs">
            <button
              className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} />
              Profile
            </button>
            <button
              className={`tab-button ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={18} />
              Notifications
            </button>
            <button
              className={`tab-button ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <Lock size={18} />
              Security
            </button>
            <button
              className={`tab-button ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              <Globe size={18} />
              Preferences
            </button>
          </div>

          {/* Content */}
          <div className="settings-content">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="settings-section">
                <h2>Personal Information</h2>
                <form className="settings-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleProfileChange}
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleProfileChange}
                        placeholder="your@email.com"
                        disabled
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={profile.phone}
                        onChange={handleProfileChange}
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div className="form-group">
                      <label>Currency</label>
                      <select name="currency" value={profile.currency} onChange={handleProfileChange}>
                        <option value="USD">USD - US Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="GBP">GBP - British Pound</option>
                        <option value="INR">INR - Indian Rupee</option>
                        <option value="AUD">AUD - Australian Dollar</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Address</label>
                      <input
                        type="text"
                        name="address"
                        value={profile.address}
                        onChange={handleProfileChange}
                        placeholder="Street address"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        name="city"
                        value={profile.city}
                        onChange={handleProfileChange}
                        placeholder="City"
                      />
                    </div>
                    <div className="form-group">
                      <label>Country</label>
                      <input
                        type="text"
                        name="country"
                        value={profile.country}
                        onChange={handleProfileChange}
                        placeholder="Country"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    className="save-button"
                    onClick={saveProfile}
                    disabled={loading}
                  >
                    <Save size={18} />
                    {loading ? 'Saving...' : 'Save Profile'}
                  </button>
                </form>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h2>Notification Preferences</h2>
                <div className="settings-form">
                  <div className="checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="emailNotifications"
                        checked={notifications.emailNotifications}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkbox-text">
                        <strong>Email Notifications</strong>
                        <p>Receive updates via email</p>
                      </span>
                    </label>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="pushNotifications"
                        checked={notifications.pushNotifications}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkbox-text">
                        <strong>Push Notifications</strong>
                        <p>Get instant notifications</p>
                      </span>
                    </label>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="smsNotifications"
                        checked={notifications.smsNotifications}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkbox-text">
                        <strong>SMS Notifications</strong>
                        <p>Receive text message alerts</p>
                      </span>
                    </label>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="weeklyReport"
                        checked={notifications.weeklyReport}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkbox-text">
                        <strong>Weekly Report</strong>
                        <p>Get weekly spending summary</p>
                      </span>
                    </label>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="monthlyReport"
                        checked={notifications.monthlyReport}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkbox-text">
                        <strong>Monthly Report</strong>
                        <p>Receive monthly financial report</p>
                      </span>
                    </label>
                  </div>

                  <button
                    type="button"
                    className="save-button"
                    onClick={saveNotifications}
                    disabled={loading}
                  >
                    <Save size={18} />
                    {loading ? 'Saving...' : 'Save Preferences'}
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="settings-section">
                <h2>Security Settings</h2>
                <div className="settings-form">
                  <h3>Change Password</h3>
                  <div className="form-group">
                    <label>Current Password</label>
                    <div className="password-input">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="oldPassword"
                        value={security.oldPassword}
                        onChange={handleSecurityChange}
                        placeholder="Enter your current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="icon-button"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={security.newPassword}
                      onChange={handleSecurityChange}
                      placeholder="Enter new password (min 8 characters)"
                    />
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={security.confirmPassword}
                      onChange={handleSecurityChange}
                      placeholder="Confirm your new password"
                    />
                  </div>

                  <button
                    type="button"
                    className="save-button"
                    onClick={changePassword}
                    disabled={loading}
                  >
                    <Save size={18} />
                    {loading ? 'Updating...' : 'Update Password'}
                  </button>

                  <div className="security-info">
                    <h3>Two-Factor Authentication</h3>
                    <p>Add an extra layer of security to your account</p>
                    <button className="secondary-button">Enable 2FA</button>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div className="settings-section">
                <h2>General Preferences</h2>
                <form className="settings-form">
                  <div className="form-group">
                    <label>Theme</label>
                    <select name="theme" value={preferences.theme} onChange={handlePreferenceChange}>
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="auto">Auto</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Language</label>
                    <select name="language" value={preferences.language} onChange={handlePreferenceChange}>
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="hi">Hindi</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Timezone</label>
                    <select name="timezone" value={preferences.timezone} onChange={handlePreferenceChange}>
                      <option value="UTC">UTC</option>
                      <option value="EST">Eastern Time</option>
                      <option value="CST">Central Time</option>
                      <option value="MST">Mountain Time</option>
                      <option value="PST">Pacific Time</option>
                      <option value="IST">Indian Standard Time</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    className="save-button"
                    onClick={savePreferences}
                    disabled={loading}
                  >
                    <Save size={18} />
                    {loading ? 'Saving...' : 'Save Preferences'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
