
import { useState } from 'react'
import zxcvbn from 'zxcvbn'
import { Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import type { TranslationKey } from '../i18n/translations'

const PasswordAnalyzer = () => {
  const { t } = useLanguage()

  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const result = zxcvbn(password)
  const score = result.score

  const strengthKeys: TranslationKey[] = [
    'veryWeak',
    'weak',
    'fair',
    'good',
    'strong',
  ]

  const colors = [
    '#FF5B62',
    '#FFAA78',
    '#F4CF65',
    '#287BFF',
    '#39D98A',
  ]

  const checks = [
    { label: 'checkLength', valid: password.length >= 8 },
    { label: 'checkUpper', valid: /[A-Z]/.test(password) },
    { label: 'checkLower', valid: /[a-z]/.test(password) },
    { label: 'checkNumber', valid: /[0-9]/.test(password) },
    { label: 'checkSpecial', valid: /[^A-Za-z0-9]/.test(password) },
  ] as const

  const strength = password.length === 0
    ? t('notTested')
    : t(strengthKeys[score])

  const strengthColor = password.length === 0
    ? '#64748B'
    : colors[score]

  const crackSeconds = Number(
    result.crack_times_seconds.offline_slow_hashing_1e4_per_second
  )

  const crackTimeKey: TranslationKey =
    crackSeconds < 60 ? 'instant' :
    crackSeconds < 3600 ? 'minutes' :
    crackSeconds < 86400 ? 'hours' :
    crackSeconds < 2592000 ? 'days' :
    crackSeconds < 31536000 ? 'months' :
    'years'

  const suggestions: TranslationKey[] = []

  if (password.length < 12) suggestions.push('suggestLength')
  if (!/[A-Z]/.test(password)) suggestions.push('suggestUpper')
  if (!/[a-z]/.test(password)) suggestions.push('suggestLower')
  if (!/[0-9]/.test(password)) suggestions.push('suggestNumber')
  if (!/[^A-Za-z0-9]/.test(password)) suggestions.push('suggestSpecial')
  if (score < 3) suggestions.push('suggestStronger')

  suggestions.push('suggestReuse', 'suggestMfa')

  return (
    <section className="analyzer">

      <div className="analyzer-heading">
        <span className="eyebrow">
          {t('analyzerEyebrow')}
        </span>

        <h2>{t('analyzerTitle')}</h2>

        <p>{t('analyzerSubtitle')}</p>
      </div>

      <div className="analyzer-card">

        <label htmlFor="password">
          {t('enterPassword')}
        </label>

        <div className="password-input-wrapper">

          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('passwordPlaceholder')}
            autoComplete="off"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? t('hide') : t('show')}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            {showPassword ? t('hide') : t('show')}
          </button>

        </div>

        <div className="strength-header">
          <span>{t('passwordStrength')}</span>

          <strong style={{ color: strengthColor }}>
            {strength}
          </strong>
        </div>

        <div className="strength-bars">
          {[0, 1, 2, 3, 4].map((bar) => (
            <div
              key={bar}
              className="strength-bar"
              style={{
                background:
                  password.length > 0 && bar <= score
                    ? colors[score]
                    : '#263247',
              }}
            />
          ))}
        </div>

        <div className="checks">
          <h3>{t('requirements')}</h3>

          {checks.map((check) => (
            <div className="check-item" key={check.label}>
              <span className={check.valid ? 'check-valid' : 'check-invalid'}>
                {check.valid ? '✓' : '○'}
              </span>

              <span>{t(check.label)}</span>
            </div>
          ))}
        </div>

        <div className="analysis-details">

          <div>
            <span>{t('characters')}</span>
            <strong>{password.length}</strong>
          </div>

          <div>
            <span>{t('estimatedGuesses')}</span>
            <strong>
              {password.length > 0
                ? result.guesses.toExponential(2)
                : '—'}
            </strong>
          </div>

          <div>
            <span>{t('crackTime')}</span>
            <strong>
              {password.length > 0 ? t(crackTimeKey) : '—'}
            </strong>
          </div>

        </div>

        <div className="feedback">
          <h3>{t('securitySuggestions')}</h3>

          {password.length === 0 ? (
            <p>{t('enterForSuggestions')}</p>
          ) : (
            <ul>
              {suggestions.map((suggestion) => (
                <li key={suggestion}>{t(suggestion)}</li>
              ))}
            </ul>
          )}

          {password.length > 0 && score >= 3 && (
            <p>{t('goodProgress')}</p>
          )}
        </div>

        <p className="privacy-note">
          <ShieldCheck size={15} />
          {t('privacyNote')}
        </p>

      </div>
    </section>
  )
}

export default PasswordAnalyzer
