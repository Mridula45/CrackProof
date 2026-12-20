
import { useState } from 'react'
import zxcvbn from 'zxcvbn'
import { Copy, RefreshCw, ShieldCheck, Check } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import './PasswordGenerator.css'
const PasswordGenerator = () => {
  const { t } = useLanguage()

  const [length, setLength] = useState(16)
  const [uppercase, setUppercase] = useState(true)
  const [lowercase, setLowercase] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const characterSets = [
    { enabled: uppercase, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
    { enabled: lowercase, chars: 'abcdefghijklmnopqrstuvwxyz' },
    { enabled: numbers, chars: '0123456789' },
    { enabled: symbols, chars: '!@#$%^&*()-_=+[]{}?' },
  ]

  // Cryptographically secure random integer without modulo bias.
  const secureRandomInt = (max: number) => {
    const range = 256
    const limit = range - (range % max)
    const values = new Uint8Array(1)

    do {
      window.crypto.getRandomValues(values)
    } while (values[0] >= limit)

    return values[0] % max
  }

  const generatePassword = () => {
    const selectedSets = characterSets.filter((set) => set.enabled)

    if (selectedSets.length === 0) {
      setError(t('generatorSelectOption'))
      setPassword('')
      return
    }

    if (length < selectedSets.length) {
      setError(t('generatorLengthError'))
      setPassword('')
      return
    }

    setError('')
    setCopied(false)

    const allCharacters = selectedSets.map((set) => set.chars).join('')
    const generated: string[] = []

    // Include at least one character from every selected category.
    selectedSets.forEach((set) => {
      generated.push(set.chars[secureRandomInt(set.chars.length)])
    })

    // Fill the remaining length using all selected characters.
    while (generated.length < length) {
      generated.push(
        allCharacters[secureRandomInt(allCharacters.length)]
      )
    }

    // Securely shuffle the characters.
    for (let i = generated.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1)
      ;[generated[i], generated[j]] = [generated[j], generated[i]]
    }

    setPassword(generated.join(''))
  }

  const copyPassword = async () => {
    if (!password) return

    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setError('')
    } catch {
      setError(t('generatorCopyError'))
      setCopied(false)
    }
  }

  const result = password ? zxcvbn(password) : null

  const strengthKeys = [
    'veryWeak',
    'weak',
    'fair',
    'good',
    'strong',
  ] as const

  const strengthColors = [
    '#FF5B62',
    '#FFAA78',
    '#F4CF65',
    '#287BFF',
    '#39D98A',
  ]

  return (
    <section className="generator">

      <div className="generator-heading">
        <span className="eyebrow">
          {t('generatorEyebrow')}
        </span>

        <h2>{t('generatorTitle')}</h2>

        <p>{t('generatorSubtitle')}</p>
      </div>

      <div className="generator-card">

        <div className="generator-output">
          <label>{t('generatedPassword')}</label>

          <div className="generated-password">
            <input
              type="text"
              value={password}
              placeholder={t('generatorPlaceholder')}
              readOnly
              aria-label={t('generatedPassword')}
            />

            <button
              type="button"
              onClick={copyPassword}
              disabled={!password}
              aria-label={t('copyPassword')}
              title={t('copyPassword')}
            >
              {copied ? <Check size={19} /> : <Copy size={19} />}
            </button>
          </div>

          {copied && (
            <p className="generator-success">
              <Check size={15} /> {t('copied')}
            </p>
          )}
        </div>

        <div className="generator-length">
          <div className="generator-label-row">
            <label htmlFor="password-length">
              {t('passwordLength')}
            </label>

            <strong>{length}</strong>
          </div>

          <input
            id="password-length"
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />

          <div className="range-labels">
            <span>8</span>
            <span>32</span>
          </div>
        </div>

        <div className="generator-options">
          <h3>{t('characterOptions')}</h3>

          <label className="generator-option">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            <span>{t('includeUppercase')}</span>
          </label>

          <label className="generator-option">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
            />
            <span>{t('includeLowercase')}</span>
          </label>

          <label className="generator-option">
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)}
            />
            <span>{t('includeNumbers')}</span>
          </label>

          <label className="generator-option">
            <input
              type="checkbox"
              checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)}
            />
            <span>{t('includeSymbols')}</span>
          </label>
        </div>

        {error && (
          <p className="generator-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          className="generate-button"
          onClick={generatePassword}
        >
          <RefreshCw size={18} />
          {t('generatorTitle')}
        </button>

        {result && (
          <div className="generator-strength">
            <div className="strength-header">
              <span>{t('passwordStrength')}</span>

              <strong style={{ color: strengthColors[result.score] }}>
                {t(strengthKeys[result.score])}
              </strong>
            </div>

            <div className="strength-bars">
              {[0, 1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className="strength-bar"
                  style={{
                    background:
                      bar <= result.score
                        ? strengthColors[result.score]
                        : '#263247',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <p className="generator-privacy">
          <ShieldCheck size={16} />
          {t('generatorPrivacy')}
        </p>

      </div>
    </section>
  )
}

export default PasswordGenerator
