import { useTranslation } from 'react-i18next'
import { playClickSound } from '../utils/sounds'
import { Home, Target, BarChart3, Trophy, Settings, Code2, Languages } from 'lucide-react'

const Navbar = ({ currentPage, onNavigate, darkMode }) => {
  const { t, i18n } = useTranslation()

  const menuItems = [
    { id: 'home', icon: Home, label: t('home') },
    { id: 'challenges', icon: Target, label: t('challenges') },
    { id: 'statistics', icon: BarChart3, label: t('statistics') },
    { id: 'leaderboard', icon: Trophy, label: t('leaderboard') },
    { id: 'settings', icon: Settings, label: t('settings') },
  ]

  const handleNavigation = (page) => {
    playClickSound()
    onNavigate(page)
  }

  const toggleLanguage = () => {
    playClickSound()
    const newLang = i18n.language === 'ar' ? 'en' : 'ar'
    i18n.changeLanguage(newLang)
    localStorage.setItem('language', newLang)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-xl border-b-2 border-blue-100 dark:border-gray-700 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t('appName')}
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t('appDescription')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-all duration-200"
              title={i18n.language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Languages className="w-4 h-4" />
              <span className="text-sm font-medium">{i18n.language === 'ar' ? 'EN' : 'ع'}</span>
            </button>
            
            <div className="flex gap-2 overflow-x-auto">
              {menuItems.map(item => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 whitespace-nowrap ${
                      currentPage === item.id
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/50'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden md:inline text-sm font-semibold">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        
        <div className="pb-2 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            من تطوير: @rulerhmod
          </p>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
