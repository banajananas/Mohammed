import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { playCorrectSound, playWrongSound, playAchievementSound } from '../utils/sounds'
import { useEffect } from 'react'
import { CheckCircle, HelpCircle, Star, X, BookOpen, PartyPopper, ThumbsUp, Dumbbell, BookMarked } from 'lucide-react'

const QuizResults = ({ quiz, answers, questions, onBack }) => {
  const { t, i18n } = useTranslation()
  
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
  const pointsEarned = Math.round((score / 100) * quiz.points)

  useEffect(() => {
    if (score === 100) {
      playAchievementSound()
    } else if (score >= 70) {
      playCorrectSound()
    }
  }, [])

  const getMessage = () => {
    if (score >= 90) return { text: t('excellentWork'), icon: PartyPopper, color: 'text-green-600' }
    if (score >= 70) return { text: t('goodJob'), icon: ThumbsUp, color: 'text-blue-600' }
    if (score >= 50) return { text: t('keepTrying'), icon: Dumbbell, color: 'text-yellow-600' }
    return { text: t('needsImprovement'), icon: BookMarked, color: 'text-red-600' }
  }

  const message = getMessage()
  const MessageIcon = message.icon

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card text-center"
      >
        <MessageIcon className="w-20 h-20 mx-auto mb-4 text-blue-600" />
        <h2 className={`text-3xl font-bold mb-2 ${message.color}`}>
          {message.text}
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
          {t('score')}: {score}%
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="card bg-blue-50 dark:bg-blue-900/20">
            <CheckCircle className="w-10 h-10 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-blue-600">{correctCount}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('correctAnswers')}</div>
          </div>
          <div className="card bg-purple-50 dark:bg-purple-900/20">
            <HelpCircle className="w-10 h-10 mx-auto mb-2 text-purple-600" />
            <div className="text-2xl font-bold text-purple-600">{questions.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('totalQuestions')}</div>
          </div>
          <div className="card bg-green-50 dark:bg-green-900/20">
            <Star className="w-10 h-10 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-green-600">{pointsEarned}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('points')}</div>
          </div>
        </div>

        <div className="space-y-4 mb-8 text-left">
          <h3 className="text-xl font-bold mb-4">{t('reviewAnswers')}</h3>
          {questions.map((q, index) => {
            const userAnswer = answers[q.id]
            let isCorrect = false
            
            if (q.type === 'multipleChoice' || q.type === 'trueFalse' || q.type === 'fillBlanks') {
              isCorrect = userAnswer === q.correctAnswer || (typeof userAnswer === 'string' && userAnswer.toLowerCase().trim() === String(q.correctAnswer).toLowerCase().trim())
            } else if (q.type === 'dragDrop') {
              isCorrect = userAnswer && JSON.stringify(userAnswer.map(i => i.id)) === JSON.stringify(q.items.sort((a, b) => a.order - b.order).map(i => i.id))
            } else if (q.type === 'openEnded') {
              isCorrect = userAnswer && userAnswer.trim().length >= 10
            }

            return (
              <div key={q.id} className={`p-4 rounded-lg border-2 ${isCorrect ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 'border-red-500 bg-red-50 dark:bg-red-900/20'}`}>
                <div className="flex items-start gap-3 mb-2">
                  {isCorrect ? <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" /> : <X className="w-6 h-6 text-red-600 flex-shrink-0" />}
                  <div className="flex-1">
                    <p className="font-medium mb-2">
                      {index + 1}. {i18n.language === 'ar' ? q.questionAr : q.questionEn}
                    </p>
                    {!isCorrect && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                        <BookOpen className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        {i18n.language === 'ar' ? q.explanationAr : q.explanationEn}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex gap-4 justify-center">
          <button onClick={onBack} className="btn btn-primary">
            {t('backToHome')}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default QuizResults
