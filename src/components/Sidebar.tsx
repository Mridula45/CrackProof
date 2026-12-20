
import { useState } from 'react'
import { motion } from 'motion/react'

import {
  LayoutDashboard,
  ShieldCheck,
  KeyRound,
  BookOpen,
  Brain,
  FileSearch,
  Settings,
  ChevronLeft,
  Menu,
} from 'lucide-react'

import { useLanguage } from '../i18n/LanguageContext'

const navigation = [
  { name: 'Dashboard', label: 'dashboard', icon: LayoutDashboard },
  { name: 'Password Analyzer', label: 'analyzer', icon: ShieldCheck },
  { name: 'Password Generator', label: 'generator', icon: KeyRound },
  { name: 'Cyber Awareness', label: 'awareness', icon: BookOpen },
  { name: 'Security Quiz', label: 'quiz', icon: Brain },
  { name: 'Attack Case Studies', label: 'cases', icon: FileSearch },

] as const

interface SidebarProps {
  active: string
  onNavigate: (page: string) => void
}

export default function Sidebar({
  active,
  onNavigate,
}: SidebarProps) {
  const { t } = useLanguage()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      animate={{ width: collapsed ? 82 : 260 }}
      className="sidebar"
    >
      <div className="sidebar-brand">
        <ShieldCheck size={25} color="#75C9FF" />

        {!collapsed && (
          <div>
            <h2>
              Crack<span>Proof</span>
            </h2>
            <p>Think Secure. Stay Protected.</p>
          </div>
        )}
      </div>

      <button
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <Menu size={18} /> : <ChevronLeft size={18} />}
      </button>

      {!collapsed && (
        <p className="sidebar-label">{t('mainMenu')}</p>
      )}

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              className={`nav-item ${
                active === item.name ? 'active' : ''
              }`}
              onClick={() => onNavigate(item.name)}
              title={t(item.label)}
            >
              <Icon size={17} />
              {!collapsed && <span>{t(item.label)}</span>}
            </button>
          )
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`nav-item ${
            active === 'Settings' ? 'active' : ''
          }`}
          onClick={() => onNavigate('Settings')}
          title={t('settings')}
        >
          <Settings size={17} />
          {!collapsed && <span>{t('settings')}</span>}
        </button>
      </div>
    </motion.aside>
  )
}
