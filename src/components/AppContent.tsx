
import { useState } from 'react'

import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import PasswordAnalyzer from './PasswordAnalyzer'
import PasswordGenerator from './PasswordGenerator'
import CyberAwareness from './CyberAwareness'
import SecurityQuiz from './SecurityQuiz'
import AttackCaseStudies from './AttackCaseStudies'
import Settings from './Settings'
import { useLanguage } from '../i18n/LanguageContext'

export default function AppContent() {
  const [activePage, setActivePage] = useState('Dashboard')
  const { t } = useLanguage()

  const pages: Record<string, string> = {
    Dashboard: 'dashboard',
    'Password Analyzer': 'analyzer',
    'Password Generator': 'generator',
    'Cyber Awareness': 'awareness',
    'Security Quiz': 'quiz',
    'Attack Case Studies': 'cases',
  }

  const pageKey = pages[activePage] as
    | 'dashboard'
    | 'analyzer'
    | 'generator'
    | 'awareness'
    | 'quiz'
    | 'cases'

  const comingSoonPages = [
    'Dashboard',
    'Password Analyzer',
    'Password Generator',
    'Cyber Awareness',
    'Security Quiz',
    'Attack Case Studies','Settings',
  ]

  return (
    <main className="app-shell">
      <Sidebar
        active={activePage}
        onNavigate={setActivePage}
      />

      <div className="page-content">

        {activePage === 'Dashboard' && <Dashboard />}
{activePage === 'Settings' && <Settings />}
        {activePage === 'Password Analyzer' && (
          <PasswordAnalyzer />
        )}

        {activePage === 'Password Generator' && (
          <PasswordGenerator />
        )}

        {activePage === 'Cyber Awareness' && (
          <CyberAwareness />
        )}

        {activePage === 'Security Quiz' && (
          <SecurityQuiz />
        )}

        {activePage === 'Attack Case Studies' && (
          <AttackCaseStudies />
        )}

        {!comingSoonPages.includes(activePage) && (
          <div className="coming-soon">
            <span>CRACKPROOF / {t('comingSoon')}</span>
            <h1>{t(pageKey)}</h1>
            <p>{t('comingDescription')}</p>
          </div>
        )}

      </div>
    </main>
  )
}
