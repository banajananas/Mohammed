import { useTranslation } from 'react-i18next'
import { getUserProgress } from '../utils/storage'
import { motion } from 'framer-motion'
import { Trophy, Medal, Lightbulb } from 'lucide-react'

const Leaderboard = () => {
  const { t } = useTranslation()
  const progress = getUserProgress()

  const mockLeaderboard = [
    { username: t('you'), totalPoints: progress.totalPoints, quizzesTaken: progress.completedQuizzes.length, rank: 1, isCurrentUser: true },
    { username: 'Ahmed', totalPoints: 2500, quizzesTaken: 45, rank: 2 },
    { username: 'Sara', totalPoints: 2200, quizzesTaken: 38, rank: 3 },
    { username: 'Mohammed', totalPoints: 1900, quizzesTaken: 32, rank: 4 },
    { username: 'Fatima', totalPoints: 1700, quizzesTaken: 28, rank: 5 },
    { username: 'Ali', totalPoints: 1500, quizzesTaken: 25, rank: 6 },
    { username: 'Noor', totalPoints: 1300, quizzesTaken: 22, rank: 7 },
    { username: 'Omar', totalPoints: 1100, quizzesTaken: 19, rank: 8 },
  ].sort((a, b) => b.totalPoints - a.totalPoints).map((user, index) => ({ ...user, rank: index + 1 }))

  const getRankIcon = (rank) => {
    const colors = {
      1: 'text-yellow-500',
      2: 'text-gray-400',
      3: 'text-orange-600',
    }
    return <Medal className={`w-8 h-8 ${colors[rank] || 'text-gray-500'}`} />
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center gap-3 mb-6">
          <Trophy className="w-8 h-8 text-yellow-500" />
          <h2 className="text-2xl font-bold">{t('leaderboard')}</h2>
        </div>

        <div className="space-y-3">
          {mockLeaderboard.map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-4 rounded-lg ${
                user.isCurrentUser
                  ? 'bg-gradient-to-r from-primary-100 to-purple-100 dark:from-primary-900/40 dark:to-purple-900/40 border-2 border-primary-500'
                  : 'bg-gray-50 dark:bg-gray-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div>{getRankIcon(user.rank)}</div>
                  <div>
                    <div className={`font-bold ${user.isCurrentUser ? 'text-primary-600 dark:text-primary-400' : ''}`}>
                      {user.username}
                      {user.isCurrentUser && <span className="text-sm ms-2">({t('you')})</span>}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {user.quizzesTaken} {t('completedQuizzes')}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">
                    {user.totalPoints}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {t('points')}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
          <p className="text-sm text-blue-800 dark:text-blue-300 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            {t('leaderboardInfo')}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Leaderboard
