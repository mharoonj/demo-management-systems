import { Link } from 'react-router-dom'
import './Home.css'

const modules = [
  {
    to: '/hms',
    title: 'Hospital Management System',
    subtitle: 'HMS',
    description:
      'Full hospital operations — admissions, beds, EMR, labs, pharmacy, staff, and ambulance coordination.',
    icon: 'fa-hospital',
    tone: 'hms',
    features: ['Patient Intake', 'Bed Management', 'EMR & Labs', 'Pharmacy'],
  },
  {
    to: '/pms-sms',
    title: 'PMS & SMS Platform',
    subtitle: 'Practice & Specialist',
    description:
      'Integrated practice management and specialist messaging for clinics and consulting workflows.',
    icon: 'fa-stethoscope',
    tone: 'pms',
    features: ['Practice Mgmt', 'Specialist SMS', 'Appointments', 'Messaging'],
  },
]

export default function Home() {
  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="eyebrow">iDoctorAccess</p>
          <h1>
            Healthcare modules in <span>one dashboard</span>
          </h1>
          <p className="lede">
            Open HMS or PMS &amp; SMS from the sidebar. Each route loads the full interactive demo.
          </p>
        </div>
      </section>

      <section className="module-grid">
        {modules.map((mod) => (
          <Link key={mod.to} to={mod.to} className={`module-card ${mod.tone}`}>
            <div className="module-icon">
              <i className={`fas ${mod.icon}`} />
            </div>
            <span className="module-badge">{mod.subtitle}</span>
            <h2>{mod.title}</h2>
            <p>{mod.description}</p>
            <ul>
              {mod.features.map((f) => (
                <li key={f}>
                  <i className="fas fa-check" /> {f}
                </li>
              ))}
            </ul>
            <span className="module-cta">
              Open module <i className="fas fa-arrow-right" />
            </span>
          </Link>
        ))}
      </section>
    </div>
  )
}
