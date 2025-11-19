import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import quizzesData from '../data/quizzes.json'
import { getUserProgress } from '../utils/storage'
import { motion } from 'framer-motion'
import { playClickSound } from '../utils/sounds'
import { Clock, HelpCircle, Star, Flame, CheckCircle, Search } from 'lucide-react'

const Home = ({ onStartQuiz }) => {
  const { t, i18n } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const progress = getUserProgress()

  const filteredQuizzes = quizzesData.filter(quiz => {
    const categoryMatch = selectedCategory === 'all' || quiz.category === selectedCategory
    const difficultyMatch = selectedDifficulty === 'all' || quiz.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const categories = ['all', 'programming', 'webDev', 'algorithms', 'databases']
  const difficulties = ['all', 'beginner', 'intermediate', 'advanced']

  const handleStartQuiz = (quiz) => {
    playClickSound()
    onStartQuiz(quiz)
  }

  const handleFilterClick = (setter, value) => {
    playClickSound()
    setter(value)
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              {t('yourProgress')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {t('level')} {progress.level} • {progress.totalPoints} {t('points')}
            </p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {progress.completedQuizzes.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {t('completedQuizzes')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 flex items-center justify-center gap-1">
                <Flame className="w-8 h-8" />
                {progress.streak || 0}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {t('streak')}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="card">
        <h3 className="text-lg font-bold mb-4">{t('filter')}</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">{t('category')}</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleFilterClick(setSelectedCategory, cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {cat === 'all' ? t('all') : t(`categories.${cat}`)}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">{t('difficulty')}</label>
            <div className="flex flex-wrap gap-2">
              {difficulties.map(diff => (
                <button
                  key={diff}
                  onClick={() => handleFilterClick(setSelectedDifficulty, diff)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedDifficulty === diff
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {diff === 'all' ? t('all') : t(diff)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuizzes.map((quiz, index) => (
          <motion.div
            key={quiz.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card hover:shadow-xl transition-shadow cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-bold group-hover:text-primary-600 transition-colors">
                {i18n.language === 'ar' ? quiz.titleAr : quiz.titleEn}
              </h3>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                quiz.difficulty === 'beginner' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                quiz.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' :
                'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
              }`}>
                {t(quiz.difficulty)}
              </span>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {i18n.language === 'ar' ? quiz.descriptionAr : quiz.descriptionEn}
            </p>
            
            <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {Math.floor(quiz.duration / 60)} {t('minutes')}
              </span>
              <span className="flex items-center gap-1">
                <HelpCircle className="w-4 h-4" />
                {quiz.questions.length} {t('questions')}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500" />
                {quiz.points}
              </span>
            </div>
            
            {progress.completedQuizzes.includes(quiz.id) && (
              <div className="mb-3 text-sm text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                {t('completed')}
              </div>
            )}
            
            <button
              onClick={() => handleStartQuiz(quiz)}
              className="btn btn-primary w-full"
            >
              {progress.completedQuizzes.includes(quiz.id) ? t('tryAgain') : t('startQuiz')}
            </button>
          </motion.div>
        ))}
      </div>

      {filteredQuizzes.length === 0 && (
        <div className="card text-center py-12">
          <Search className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
            {t('noQuizzesFound')}
          </p>
        </div>
      )}
    </div>
  )
}

export default Home
