
import { useState } from 'react'
import {
  ShieldAlert,
  MailWarning,
  Wifi,
  LockKeyhole,
  Smartphone,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Lightbulb,
} from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const CyberAwareness = () => {
  const { t } = useLanguage()
  const [answer, setAnswer] = useState('')
  const [showExplanation, setShowExplanation] = useState(false)

  const lessons = [
    {
      icon: MailWarning,
      title: 'awarenessPhishing',
      description: 'awarenessPhishingDesc',
      tip: 'awarenessPhishingTip',
    },
    {
      icon: Wifi,
      title: 'awarenessWifi',
      description: 'awarenessWifiDesc',
      tip: 'awarenessWifiTip',
    },
    {
      icon: LockKeyhole,
      title: 'awarenessPasswords',
      description: 'awarenessPasswordsDesc',
      tip: 'awarenessPasswordsTip',
    },
    {
      icon: Smartphone,
      title: 'awarenessDevices',
      description: 'awarenessDevicesDesc',
      tip: 'awarenessDevicesTip',
    },
  ] as const

  const handleAnswer = (selected: string) => {
    setAnswer(selected)
    setShowExplanation(true)
  }

  const resetChallenge = () => {
    setAnswer('')
    setShowExplanation(false)
  }

  return (
    <section className="awareness-page">

      <header className="awareness-heading">
        <span className="eyebrow">
          {t('awarenessEyebrow')}
        </span>

        <h2>{t('awarenessTitlePage')}</h2>

        <p>{t('awarenessSubtitlePage')}</p>
      </header>

      <div className="awareness-hero">
        <div className="awareness-hero-icon">
          <ShieldAlert size={34} />
        </div>

        <div>
          <span>{t('awarenessMission')}</span>
          <h3>{t('awarenessHeroTitle')}</h3>
          <p>{t('awarenessHeroDescription')}</p>
        </div>
      </div>

      <div className="awareness-section-heading">
        <div>
          <span className="eyebrow">{t('awarenessLearn')}</span>
          <h3>{t('awarenessTopics')}</h3>
        </div>
      </div>

      <div className="awareness-grid">
        {lessons.map((lesson, index) => {
          const Icon = lesson.icon

          return (
            <article className="awareness-card" key={lesson.title}>
              <div className="awareness-card-top">
                <span className="awareness-icon">
                  <Icon size={23} />
                </span>
                <span>0{index + 1}</span>
              </div>

              <h3>{t(lesson.title)}</h3>
              <p>{t(lesson.description)}</p>

              <div className="awareness-tip">
                <Lightbulb size={17} />
                <span>{t(lesson.tip)}</span>
              </div>
            </article>
          )
        })}
      </div>

      <div className="phishing-challenge">
        <div className="challenge-heading">
          <span className="eyebrow">{t('awarenessChallenge')}</span>
          <h3>{t('awarenessChallengeTitle')}</h3>
          <p>{t('awarenessChallengeDescription')}</p>
        </div>

        <div className="fake-email">
          <div className="fake-email-top">
            <MailWarning size={20} />
            <span>{t('awarenessSampleEmail')}</span>
          </div>

          <p><strong>{t('awarenessFrom')}</strong> support@secure-bank.example</p>
          <p><strong>{t('awarenessSubject')}</strong> {t('awarenessEmailSubject')}</p>

          <div className="fake-email-message">
            {t('awarenessEmailMessage')}
          </div>
        </div>

        <h4>{t('awarenessQuestion')}</h4>

        <div className="challenge-options">
          <button
            type="button"
            className={`challenge-option ${answer === 'phishing' ? 'selected' : ''}`}
            onClick={() => handleAnswer('phishing')}
            disabled={showExplanation}
          >
            <ShieldAlert size={19} />
            {t('awarenessPhishingAnswer')}
          </button>

          <button
            type="button"
            className={`challenge-option ${answer === 'safe' ? 'selected' : ''}`}
            onClick={() => handleAnswer('safe')}
            disabled={showExplanation}
          >
            <CheckCircle2 size={19} />
            {t('awarenessSafeAnswer')}
          </button>
        </div>

        {showExplanation && (
          <div className={`challenge-feedback ${answer === 'phishing' ? 'correct' : 'incorrect'}`}>
            {answer === 'phishing' ? (
              <CheckCircle2 size={21} />
            ) : (
              <XCircle size={21} />
            )}

            <div>
              <strong>
                {answer === 'phishing'
                  ? t('awarenessCorrect')
                  : t('awarenessIncorrect')}
              </strong>

              <p>{t('awarenessExplanation')}</p>
            </div>
          </div>
        )}

        {showExplanation && (
          <button
            type="button"
            className="challenge-reset"
            onClick={resetChallenge}
          >
            <RefreshCw size={16} />
            {t('awarenessTryAgain')}
          </button>
        )}

      </div>

      <div className="awareness-bottom-tip">
        <ShieldAlert size={22} />
        <p>{t('awarenessFinalTip')}</p>
      </div>

    </section>
  )
}

export default CyberAwareness
