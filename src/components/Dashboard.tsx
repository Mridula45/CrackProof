
import { motion } from 'motion/react'
import {
  ShieldCheck,
  KeyRound,
  BookOpen,
  Brain,
  FileSearch,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

import { useLanguage } from '../i18n/LanguageContext'
import { useEffect } from 'react'
const features = [
  {
    title: 'analyzer',
    description: 'analyzerDescription',
    action: 'analyzerAction',
    icon: ShieldCheck,
  },
  {
    title: 'generator',
    description: 'generatorDescription',
    action: 'generatorAction',
    icon: KeyRound,
  },
  {
    title: 'awareness',
    description: 'awarenessDescriptionCard',
    action: 'awarenessAction',
    icon: BookOpen,
  },
  {
    title: 'quiz',
    description: 'quizDescription',
    action: 'quizAction',
    icon: Brain,
  },
  {
    title: 'cases',
    description: 'casesDescription',
    action: 'casesAction',
    icon: FileSearch,
  },
] as const

export default function Dashboard() {
  const { language, setLanguage, t } = useLanguage()
useEffect(() => {
  document.documentElement.lang = language
}, [language])
  return (
    <div className="dashboard">

      <header className="dashboard-topline">
        <span>✦ {t('studio')}</span>

        <div className="language-control">
          <span>LANGUAGE</span>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value as 'en' | 'ta' | 'hi')
            }
            aria-label="Choose language"
          >
            <option value="en">🇬🇧 English</option>
            <option value="ta">🇮🇳 தமிழ்</option>
            <option value="hi">🇮🇳 हिन्दी</option>
          </select>
        </div>

        <span>{t('digitalSpace')}</span>
      </header>

      <section className="hero-stage">

        <div className="hero-copy">
          <div className="hero-kicker">
            <Sparkles size={14} />
            {t('kicker')}
          </div>

          <h1>
            {t('hero1')}
            <br />
            <em>{t('hero2')}</em>
          </h1>

          <p>{t('heroDescription')}</p>

          <a href="#security-tools" className="hero-cta">
            {t('explore')}
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="hero-side-note hero-note-left">
          <span>01 / {t('defence')}</span>
          <strong>{t('defenceTitle')}</strong>
          <small>{t('defenceDescription')}</small>
        </div>

        <div className="hero-side-note hero-note-right">
          <span>02 / {t('awareness')}</span>
          <strong>{t('awarenessTitle')}</strong>
          <small>{t('awarenessDescription')}</small>
        </div>

        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />

        <div className="hero-core">
          <ShieldCheck size={34} />
        </div>

      </section>

      <section className="feature-section" id="security-tools">

        <div className="feature-heading">
          <div>
            <span className="section-kicker">
              {t('toolkit')}
            </span>

            <h2>{t('sectionTitle')}</h2>
          </div>

          <p>{t('sectionDescription')}</p>
        </div>

        <div className="feature-rail">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.article
                key={feature.title}
                className="feature-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -5 }}
              >

                <div className="feature-card-top">
                  <span className="feature-icon">
                    <Icon size={20} />
                  </span>

                  <span className="feature-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{t(feature.title)}</h3>

                <p>{t(feature.description)}</p>

                <a href="#security-tools">
                  {t(feature.action)}
                  <ArrowUpRight size={14} />
                </a>

              </motion.article>
            )
          })}

        </div>
      </section>

      <section className="daily-note">
        <div className="daily-note-symbol">
          <Sparkles size={19} />
        </div>

        <div>
          <span>{t('dailyHabit')}</span>
          <h3>{t('tipTitle')}</h3>
          <p>{t('tipDescription')}</p>
        </div>

        <span className="daily-note-index">TIP / 001</span>
      </section>

      <footer className="dashboard-footer">
        {t('footer')}
      </footer>

    </div>
  )
}
