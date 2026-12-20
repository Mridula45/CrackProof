
import { useState } from 'react'
import {
  ShieldAlert,
  Database,
  Fuel,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  CalendarDays,
} from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import './AttackCaseStudies.css'

const cases = [
  {
    id: 'wannacry',
    year: '2017',
    icon: ShieldAlert,
    title: 'case1Title',
    category: 'case1Category',
    summary: 'case1Summary',
    what: 'case1What',
    impact: 'case1Impact',
    lesson: 'case1Lesson',
  },
  {
    id: 'equifax',
    year: '2017',
    icon: Database,
    title: 'case2Title',
    category: 'case2Category',
    summary: 'case2Summary',
    what: 'case2What',
    impact: 'case2Impact',
    lesson: 'case2Lesson',
  },
  {
    id: 'colonial',
    year: '2021',
    icon: Fuel,
    title: 'case3Title',
    category: 'case3Category',
    summary: 'case3Summary',
    what: 'case3What',
    impact: 'case3Impact',
    lesson: 'case3Lesson',
  },
] as const

export default function AttackCaseStudies() {
  const { t } = useLanguage()
  const [expanded, setExpanded] = useState<string | null>('wannacry')

  return (
    <section className="cases-page">
      <header className="cases-header">
        <span className="cases-eyebrow">
          <ShieldAlert size={18} />
          CRACKPROOF / {t('casesEyebrow')}
        </span>

        <h1>{t('casesTitle')}</h1>
        <p>{t('casesSubtitle')}</p>
      </header>

      <div className="cases-intro">
        <div className="cases-intro-icon">
          <Lightbulb size={28} />
        </div>
        <div>
          <h2>{t('casesIntroTitle')}</h2>
          <p>{t('casesIntroDescription')}</p>
        </div>
      </div>

      <div className="cases-list">
        {cases.map((item, index) => {
          const Icon = item.icon
          const isOpen = expanded === item.id

          return (
            <article className="case-card" key={item.id}>
              <button
                className="case-card-header"
                onClick={() =>
                  setExpanded(isOpen ? null : item.id)
                }
                aria-expanded={isOpen}
              >
                <div className="case-icon">
                  <Icon size={28} />
                </div>

                <div className="case-heading">
                  <span className="case-number">
                    CASE STUDY 0{index + 1}
                  </span>
                  <h2>{t(item.title)}</h2>
                  <div className="case-meta">
                    <span>
                      <CalendarDays size={15} />
                      {item.year}
                    </span>
                    <span>{t(item.category)}</span>
                  </div>
                </div>

                <span className="case-toggle">
                  {isOpen ? <ChevronUp /> : <ChevronDown />}
                </span>
              </button>

              {isOpen && (
                <div className="case-details">
                  <p className="case-summary">
                    {t(item.summary)}
                  </p>

                  <div className="case-detail-section">
                    <h3>{t('casesWhatHappened')}</h3>
                    <p>{t(item.what)}</p>
                  </div>

                  <div className="case-detail-section">
                    <h3>{t('casesImpact')}</h3>
                    <p>{t(item.impact)}</p>
                  </div>

                  <div className="case-lesson">
                    <Lightbulb size={21} />
                    <div>
                      <h3>{t('casesLesson')}</h3>
                      <p>{t(item.lesson)}</p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>

      <div className="cases-footer">
        <ShieldAlert size={25} />
        <p>{t('casesFooter')}</p>
      </div>
    </section>
  )
}
