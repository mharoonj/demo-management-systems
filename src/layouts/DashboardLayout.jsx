import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import './DashboardLayout.css'

const navItems = [
  { to: '/', label: 'Overview', icon: 'fa-th-large', end: true },
  { to: '/hms', label: 'Hospital HMS', icon: 'fa-hospital', end: false },
  { to: '/pms-sms', label: 'PMS & SMS', icon: 'fa-stethoscope', end: false },
]

const titles = {
  '/': 'Platform Overview',
  '/hms': 'Hospital Management System',
  '/pms-sms': 'PMS & SMS Platform',
}

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const title = titles[location.pathname] || 'Dashboard'
  const isEmbed = location.pathname !== '/'

  return (
    <div className={`dashboard ${collapsed ? 'collapsed' : ''}`}>
      <aside className="dash-sidebar">
        <div className="dash-sidebar-header">
          <img src="/cropped-icon.jpg" alt="iDoctorAccess" className="dash-brand-icon" />
          {!collapsed && <h2>iDoctorAccess</h2>}
          <button
            type="button"
            className="dash-sidebar-toggle"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
          >
            <i className={`fas ${collapsed ? 'fa-angles-right' : 'fa-angles-left'}`} />
          </button>
        </div>

        <nav className="dash-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `dash-nav-item ${isActive ? 'active' : ''}`}
            >
              <i className={`fas ${item.icon}`} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {!collapsed && (
          <div className="dash-sidebar-footer">
            Integrated Healthcare Platform
          </div>
        )}
      </aside>

      <div className="dash-main">
        {!isEmbed && (
          <header className="dash-topbar">
            <h3>{title}</h3>
            <div className="dash-user">
              <div className="dash-avatar">AD</div>
              <div className="dash-user-info">
                <span className="name">Admin User</span>
                <span className="role">Platform Admin</span>
              </div>
            </div>
          </header>
        )}
        <div className={`dash-content ${isEmbed ? 'embed' : ''}`}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
