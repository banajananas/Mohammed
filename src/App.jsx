import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Home from './components/Home'
import Quiz from './components/Quiz'
import Statistics from './components/Statistics'
import Leaderboard from './components/Leaderboard'
import Challenges from './components/Challenges'
import Settings from './components/Settings'
import Navbar from './components/Navbar'
import Achievement from './components/Achievement'
import { checkAchievements } from './utils/achievements'

function App() {
  const { i18n } = useTranslation()
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedQuiz, setSelectedQuiz] = useState(null)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : true
  })
  const [showAchievement, setShowAchievement] = useState(null)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  const handleStartQuiz = (quiz) => {
    setSelectedQuiz(quiz)
    setCurrentPage('quiz')
  }

  const handleQuizComplete = (results) => {
    const newAchievements = checkAchievements(results)
    if (newAchievements.length > 0) {
      setShowAchievement(newAchievements[0])
      setTimeout(() => setShowAchievement(null), 5000)
    }
    setCurrentPage('statistics')
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onStartQuiz={handleStartQuiz} />
      case 'quiz':
        return <Quiz quiz={selectedQuiz} onComplete={handleQuizComplete} onBack={() => setCurrentPage('home')} />
      case 'statistics':
        return <Statistics onBack={() => setCurrentPage('home')} />
      case 'leaderboard':
        return <Leaderboard />
      case 'challenges':
        return <Challenges onStartQuiz={handleStartQuiz} />
      case 'settings':
        return <Settings darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />
      default:
        return <Home onStartQuiz={handleStartQuiz} />
    }
  }

  return (
    <div className="mobile-container min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} darkMode={darkMode} />
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {renderPage()}
      </main>
      {showAchievement && <Achievement achievement={showAchievement} />}
    </div>
  )
}

export default App
