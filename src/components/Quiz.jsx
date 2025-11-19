import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import QuestionMultipleChoice from './questions/QuestionMultipleChoice'
import QuestionTrueFalse from './questions/QuestionTrueFalse'
import QuestionOpenEnded from './questions/QuestionOpenEnded'
import QuestionDragDrop from './questions/QuestionDragDrop'
import QuestionFillBlanks from './questions/QuestionFillBlanks'
import QuizResults from './QuizResults'
import { addQuizResult } from '../utils/storage'
import { motion } from 'framer-motion'
import { Clock, Lightbulb, BookOpen } from 'lucide-react'

const Quiz = ({ quiz, onComplete, onBack }) => {
  const { i18n } = useTranslation()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showHint, setShowHint] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(quiz.duration)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [startTime] = useState(Date.now())
  const [questions] = useState(() => {
    return [...quiz.questions].sort(() => Math.random() - 0.5)
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleFinishQuiz()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const currentQuestion = questions[currentQuestionIndex]

  const handleAnswer = (answer) => {
    setAnswers({ ...answers, [currentQuestion.id]: answer })
    setShowExplanation(false)
    setShowHint(false)
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setShowExplanation(false)
      setShowHint(false)
    } else {
      handleFinishQuiz()
    }
  }

  const handleFinishQuiz = () => {
    const endTime = Date.now()
    const duration = Math.floor((endTime - startTime) / 1000)
    let correctCount = 0

    questions.forEach(q => {
      const userAnswer = answers[q.id]
      if (q.type === 'multipleChoice' || q.type === 'trueFalse' || q.type === 'fillBlanks') {
        if (userAnswer === q.correctAnswer || (typeof userAnswer === 'string' && userAnswer.toLowerCase().trim() === String(q.correctAnswer).toLowerCase().trim())) {
          correctCount++
        }
      } else if (q.type === 'dragDrop') {
        if (userAnswer && JSON.stringify(userAnswer.map(i => i.id)) === JSON.stringify(q.items.sort((a, b) => a.order - b.order).map(i => i.id))) {
          correctCount++
        }
      } else if (q.type === 'openEnded') {
        if (userAnswer && userAnswer.trim().length >= 10) {
          correctCount++
        }
      }
    })

    const score = Math.round((correctCount / questions.length) * 100)
    const results = {
      quizId: quiz.id,
      score,
      totalQuestions: questions.length,
      correctAnswers: correctCount,
      duration,
      pointsEarned: Math.round((score / 100) * quiz.points),
      answers,
      questions
    }

    addQuizResult(quiz.id, results)
    setQuizCompleted(true)
    onComplete(results)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (quizCompleted) {
    const correctCount = Object.keys(answers).filter(qId => {
      const q = questions.find(question => question.id === qId)
      const userAnswer = answers[qId]
      if (!q) return false
      if (q.type === 'multipleChoice' || q.type === 'trueFalse' || q.type === 'fillBlanks') {
        return userAnswer === q.correctAnswer || (typeof userAnswer === 'string' && userAnswer.toLowerCase().trim() === String(q.correctAnswer).toLowerCase().trim())
      }
      return false
    }).length

    return <QuizResults
      quiz={quiz}
      answers={answers}
      questions={questions}
      onBack={onBack}
    />
  }

  const renderQuestion = () => {
    switch (currentQuestion.type) {
      case 'multipleChoice':
        return <QuestionMultipleChoice question={currentQuestion} onAnswer={handleAnswer} currentAnswer={answers[currentQuestion.id]} language={i18n.language} />
      case 'trueFalse':
        return <QuestionTrueFalse question={currentQuestion} onAnswer={handleAnswer} currentAnswer={answers[currentQuestion.id]} language={i18n.language} />
      case 'openEnded':
        return <QuestionOpenEnded question={currentQuestion} onAnswer={handleAnswer} currentAnswer={answers[currentQuestion.id]} language={i18n.language} />
      case 'dragDrop':
        return <QuestionDragDrop question={currentQuestion} onAnswer={handleAnswer} currentAnswer={answers[currentQuestion.id]} language={i18n.language} />
      case 'fillBlanks':
        return <QuestionFillBlanks question={currentQuestion} onAnswer={handleAnswer} currentAnswer={answers[currentQuestion.id]} language={i18n.language} />
      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-6"
      >
        <div className="flex justify-between items-center mb-4">
          <button onClick={onBack} className="btn btn-secondary text-sm">
            ← {i18n.language === 'ar' ? 'رجوع' : 'Back'}
          </button>
          <div className={`flex items-center gap-2 text-xl font-bold ${timeRemaining < 60 ? 'text-red-600 animate-pulse' : 'text-primary-600'}`}>
            <Clock className="w-5 h-5" />
            {formatTime(timeRemaining)}
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>{i18n.language === 'ar' ? 'سؤال' : 'Question'} {currentQuestionIndex + 1} {i18n.language === 'ar' ? 'من' : 'of'} {questions.length}</span>
            <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="progress-bar"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <h2 className="text-xl font-bold mb-6">
          {i18n.language === 'ar' ? quiz.titleAr : quiz.titleEn}
        </h2>

        {renderQuestion()}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => setShowHint(!showHint)}
            className="btn btn-secondary text-sm flex items-center gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            {i18n.language === 'ar' ? 'تلميح' : 'Hint'}
          </button>
          
          {answers[currentQuestion.id] && (
            <>
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="btn btn-secondary text-sm flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                {i18n.language === 'ar' ? 'الشرح' : 'Explanation'}
              </button>
              
              <button
                onClick={handleNext}
                className="btn btn-primary"
              >
                {currentQuestionIndex < questions.length - 1 
                  ? (i18n.language === 'ar' ? 'التالي' : 'Next') 
                  : (i18n.language === 'ar' ? 'إنهاء' : 'Finish')} →
              </button>
            </>
          )}
        </div>

        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg"
          >
            <p className="text-sm text-yellow-800 dark:text-yellow-300 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 flex-shrink-0" />
              {i18n.language === 'ar' ? currentQuestion.hintAr : currentQuestion.hintEn}
            </p>
          </motion.div>
        )}

        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg"
          >
            <p className="text-sm text-blue-800 dark:text-blue-300 flex items-center gap-2">
              <BookOpen className="w-4 h-4 flex-shrink-0" />
              {i18n.language === 'ar' ? currentQuestion.explanationAr : currentQuestion.explanationEn}
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default Quiz
