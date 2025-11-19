import { useTranslation } from 'react-i18next'
import challengesData from '../data/challenges.json'
import quizzesData from '../data/quizzes.json'
import { motion } from 'framer-motion'
import { playClickSound } from '../utils/sounds'
import { Target, Zap, Calendar, Clock, CheckCircle } from 'lucide-react'

const Challenges = ({ onStartQuiz }) => {
  const { t, i18n } = useTranslation()

  const dailyChallenges = challengesData.filter(c => c.type === 'daily')
  const weeklyChallenges = challengesData.filter(c => c.type === 'weekly')

  const handleStartChallenge = (challenge) => {
    playClickSound()
    const quiz = quizzesData.find(q => q.id === challenge.quizId)
    if (quiz) {
      onStartQuiz({ ...quiz, isChallenge: true, challengeData: challenge })
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center gap-3 mb-2">
          <Target className="w-8 h-8 text-blue-600" />
          <h2 className="text-2xl font-bold">{t('challenges')}</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          {t('challengesDescription')}
        </p>
      </motion.div>

      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Zap className="w-6 h-6 text-orange-600" />
          {t('dailyChallenge')}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {dailyChallenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border-2 border-orange-200 dark:border-orange-700"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-lg">
                    {i18n.language === 'ar' ? challenge.titleAr : challenge.titleEn}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {i18n.language === 'ar' ? challenge.descriptionAr : challenge.descriptionEn}
                  </p>
                </div>
                <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {Math.floor(challenge.timeLimit / 60)} {t('minutes')}
                </div>
                <div className="text-lg font-bold text-orange-600">
                  +{challenge.points} {t('points')}
                </div>
              </div>

              <button
                onClick={() => handleStartChallenge(challenge)}
                className="btn btn-primary w-full bg-orange-600 hover:bg-orange-700"
              >
                {t('startChallenge')}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-purple-600" />
          {t('weeklyChallenge')}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {weeklyChallenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-2 border-purple-200 dark:border-purple-700"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-lg">
                    {i18n.language === 'ar' ? challenge.titleAr : challenge.titleEn}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {i18n.language === 'ar' ? challenge.descriptionAr : challenge.descriptionEn}
                  </p>
                </div>
                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
              </div>

              <div className="mb-4 p-3 bg-white dark:bg-gray-700 rounded-lg">
                <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">{t('requirement')}:</div>
                <div className="text-sm font-medium flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  {challenge.requirement.quizzesCount} {t('completedQuizzes')}
                </div>
                <div className="text-sm font-medium flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  {challenge.requirement.minSuccessRate}% {t('minSuccessRate')}
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(challenge.endDate).toLocaleDateString(i18n.language === 'ar' ? 'ar-SA' : 'en-US')}
                </div>
                <div className="text-lg font-bold text-purple-600">
                  +{challenge.points} {t('points')}
                </div>
              </div>

              <button
                className="btn btn-primary w-full bg-purple-600 hover:bg-purple-700"
              >
                {t('viewProgress')}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Challenges
