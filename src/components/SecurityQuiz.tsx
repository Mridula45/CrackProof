
import { useState } from 'react'
import { ShieldCheck, ArrowRight, RotateCcw, Trophy } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import './SecurityQuiz.css'

const questions = [
  {
    q: 'quizQ1',
    options: ['quizQ1A', 'quizQ1B', 'quizQ1C', 'quizQ1D'],
    answer: 1,
    explanation: 'quizE1',
  },
  {
    q: 'quizQ2',
    options: ['quizQ2A', 'quizQ2B', 'quizQ2C', 'quizQ2D'],
    answer: 2,
    explanation: 'quizE2',
  },
  {
    q: 'quizQ3',
    options: ['quizQ3A', 'quizQ3B', 'quizQ3C', 'quizQ3D'],
    answer: 1,
    explanation: 'quizE3',
  },
  {
    q: 'quizQ4',
    options: ['quizQ4A', 'quizQ4B', 'quizQ4C', 'quizQ4D'],
    answer: 0,
    explanation: 'quizE4',
  },
  {
    q: 'quizQ5',
    options: ['quizQ5A', 'quizQ5B', 'quizQ5C', 'quizQ5D'],
    answer: 2,
    explanation: 'quizE5',
  },
  {
    q: 'quizQ6',
    options: ['quizQ6A', 'quizQ6B', 'quizQ6C', 'quizQ6D'],
    answer: 1,
    explanation: 'quizE6',
  },
  {
    q: 'quizQ7',
    options: ['quizQ7A', 'quizQ7B', 'quizQ7C', 'quizQ7D'],
    answer: 0,
    explanation: 'quizE7',
  },
  {
    q: 'quizQ8',
    options: ['quizQ8A', 'quizQ8B', 'quizQ8C', 'quizQ8D'],
    answer: 3,
    explanation: 'quizE8',
  },
  {
    q: 'quizQ9',
    options: ['quizQ9A', 'quizQ9B', 'quizQ9C', 'quizQ9D'],
    answer: 1,
    explanation: 'quizE9',
  },
  {
    q: 'quizQ10',
    options: ['quizQ10A', 'quizQ10B', 'quizQ10C', 'quizQ10D'],
    answer: 2,
    explanation: 'quizE10',
  },
] as const

export default function SecurityQuiz() {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[current]
  const progress = ((current + 1) / questions.length) * 100

  const chooseAnswer = (index: number) => {
    if (selected !== null) return

    setSelected(index)

    if (index === question.answer) {
      setScore(previous => previous + 1)
    }
  }

  const nextQuestion = () => {
    if (current === questions.length - 1) {
      setFinished(true)
    } else {
      setCurrent(previous => previous + 1)
      setSelected(null)
    }
  }

  const restartQuiz = () => {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <section className="quiz-page">
      <div className="quiz-header">
        <span className="quiz-eyebrow">
          <ShieldCheck size={18} /> CRACKPROOF / {t('quizEyebrow')}
        </span>
        <h1>{t('quizTitle')}</h1>
        <p>{t('quizSubtitle')}</p>
      </div>

      {!finished ? (
        <div className="quiz-card">
          <div className="quiz-progress-info">
            <span>{t('quizQuestion')} {current + 1} / {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="quiz-progress">
            <div
              className="quiz-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h2 className="quiz-question">{t(question.q)}</h2>

          <div className="quiz-options">
            {question.options.map((option, index) => {
              const isCorrect = index === question.answer
              const isSelected = selected === index

              let className = 'quiz-option'

              if (selected !== null && isCorrect) className += ' correct'
              else if (isSelected) className += ' incorrect'

              return (
                <button
                  key={option}
                  className={className}
                  onClick={() => chooseAnswer(index)}
                  disabled={selected !== null}
                >
                  <span className="quiz-option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{t(option)}</span>
                </button>
              )
            })}
          </div>

          {selected !== null && (
            <div className={`quiz-feedback ${selected === question.answer ? 'success' : 'error'}`}>
              <strong>
                {selected === question.answer
                  ? t('quizCorrect')
                  : t('quizIncorrect')}
              </strong>
              <p>{t(question.explanation)}</p>
            </div>
          )}

          {selected !== null && (
            <button className="quiz-next" onClick={nextQuestion}>
              {current === questions.length - 1
                ? t('quizSeeResults')
                : t('quizNext')}
              <ArrowRight size={19} />
            </button>
          )}
        </div>
      ) : (
        <div className="quiz-card quiz-result">
          <Trophy size={52} />
          <h2>{t('quizCompleted')}</h2>
          <div className="quiz-score">{score} / {questions.length}</div>
          <p>{t('quizResultMessage')}</p>
          <button className="quiz-next" onClick={restartQuiz}>
            <RotateCcw size={19} /> {t('quizRestart')}
          </button>
        </div>
      )}
    </section>
  )
}
