import { useTranslation } from 'react-i18next'
import { getUserProgress } from '../utils/storage'
import { getUnlockedAchievements } from '../utils/achievements'
import { motion } from 'framer-motion'
import { Target, Star, CheckCircle, Flame, BarChart3 } from 'lucide-react'

const Statistics = ({ onBack }) => {
  const { t, i18n } = useTranslation()
  const progress = getUserProgress()
  const achievements = getUnlockedAchievements()

  const totalQuestions = progress.quizHistory?.reduce((sum, quiz) => sum + quiz.totalQuestions, 0) || 0
  const totalCorrect = progress.quizHistory?.reduce((sum, quiz) => sum + quiz.correctAnswers, 0) || 0
  const successRate = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <button onClick={onBack} className="btn btn-secondary mb-4 text-sm">
          ← {t('backToHome')}
        </button>
        <h2 className="text-2xl font-bold mb-6">{t('statistics')}</h2>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="card bg-blue-50 dark:bg-blue-900/20">
            <Target className="w-10 h-10 mx-auto mb-2 text-blue-600" />
            <div className="text-3xl font-bold text-blue-600">{progress.level}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('level')}</div>
          </div>
          <div className="card bg-green-50 dark:bg-green-900/20">
            <Star className="w-10 h-10 mx-auto mb-2 text-green-600" />
            <div className="text-3xl font-bold text-green-600">{progress.totalPoints}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('points')}</div>
          </div>
          <div className="card bg-purple-50 dark:bg-purple-900/20">
            <CheckCircle className="w-10 h-10 mx-auto mb-2 text-purple-600" />
            <div className="text-3xl font-bold text-purple-600">{progress.completedQuizzes.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('completedQuizzes')}</div>
          </div>
          <div className="card bg-orange-50 dark:bg-orange-900/20">
            <Flame className="w-10 h-10 mx-auto mb-2 text-orange-600" />
            <div className="text-3xl font-bold text-orange-600">{progress.streak || 0}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('streak')}</div>
          </div>
        </div>

        <div className="card bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 mb-6">
          <h3 className="text-lg font-bold mb-2">{t('successRate')}</h3>
          <div className="text-4xl font-bold text-primary-600">{successRate}%</div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            {totalCorrect} {t('correctAnswers')} {t('of')} {totalQuestions}
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold mb-4">{t('badges')}</h3>
          {achievements.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="card bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 text-center"
                >
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <div className="font-bold text-sm">
                    {i18n.language === 'ar' ? achievement.nameAr : achievement.nameEn}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {i18n.language === 'ar' ? achievement.descriptionAr : achievement.descriptionEn}
                  </div>
                  <div className="text-xs text-primary-600 mt-2">+{achievement.points} {t('points')}</div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
              {t('noAchievementsYet')}
            </p>
          )}
        </div>

        <div className="card">
          <h3 className="text-lg font-bold mb-4">{t('quizHistory')}</h3>
          {progress.quizHistory && progress.quizHistory.length > 0 ? (
            <div className="space-y-3">
              {progress.quizHistory.slice(0, 10).map((quiz, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div>
                    <div className="font-medium">
                      {new Date(quiz.date).toLocaleDateString(i18n.language === 'ar' ? 'ar-SA' : 'en-US')}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {Math.floor(quiz.duration / 60)}:{(quiz.duration % 60).toString().padStart(2, '0')} {t('minutes')}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${quiz.score >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                      {quiz.score}%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {quiz.correctAnswers}/{quiz.totalQuestions}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 dark:text-gray-400">{t('noQuizzesYet')}</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">{t('startYourJourney')}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default Statistics
