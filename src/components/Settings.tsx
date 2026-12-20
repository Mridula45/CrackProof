
import { useLanguage } from '../i18n/LanguageContext'
import type { Language } from '../i18n/translations'
import './Settings.css'
export default function Settings() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <section className="settings-page">
      <div className="settings-header">
        <span className="eyebrow">CRACKPROOF / PREFERENCES</span>
        <h1>{t('settingsTitle')}</h1>
        <p>{t('settingsSubtitle')}</p>
      </div>

      <div className="settings-card">
        <div className="settings-card-heading">
          <h2>{t('settingsLanguageTitle')}</h2>
          <p>{t('settingsLanguageDescription')}</p>
        </div>

        <label htmlFor="language-select">
          {t('settingsChooseLanguage')}
        </label>

        <select
          id="language-select"
          value={language}
          onChange={(event) =>
            setLanguage(event.target.value as Language)
          }
          className="settings-select"
        >
          <option value="en">English</option>
          <option value="ta">தமிழ்</option>
          <option value="hi">हिन्दी</option>
        </select>

        <p className="settings-note">
          {t('settingsLanguageNote')}
        </p>
      </div>

      <div className="settings-card">
        <div className="settings-card-heading">
          <h2>{t('settingsAboutTitle')}</h2>
          <p>{t('settingsAboutDescription')}</p>
        </div>
        <div className="settings-about">
          <span>🛡️</span>
          <div>
            <h3>CrackProof</h3>
            <p>{t('settingsAboutTagline')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
