import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { playClickSound } from '../utils/sounds'
import { Settings as SettingsIcon, Languages, Moon, Sun, Volume2, VolumeX, Info } from 'lucide-react'

const Settings = ({ darkMode, onToggleDarkMode }) => {
  const { t, i18n } = useTranslation()
  const [soundEffects, setSoundEffects] = useState(() => {
    const saved = localStorage.getItem('soundEffects')
    return saved === null ? true : saved === 'true'
  })

  const changeLanguage = (lng) => {
    playClickSound()
    i18n.changeLanguage(lng)
    localStorage.setItem('language', lng)
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lng
  }

  const handleToggleDarkMode = () => {
    playClickSound()
    onToggleDarkMode()
  }

  const handleToggleSound = () => {
    playClickSound()
    const newValue = !soundEffects
    setSoundEffects(newValue)
    localStorage.setItem('soundEffects', newValue.toString())
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center gap-3 mb-6">
          <SettingsIcon className="w-8 h-8 text-blue-600" />
          <h2 className="text-2xl font-bold">{t('settings')}</h2>
        </div>

        <div className="space-y-6">
          <div className="card bg-gray-50 dark:bg-gray-700">
            <div className="flex items-center gap-2 mb-4">
              <Languages className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold">{t('language')}</h3>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => changeLanguage('ar')}
                className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                  i18n.language === 'ar'
                    ? 'border-primary-600 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/40 dark:to-purple-900/40 shadow-lg'
                    : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                }`}
              >
                <div className="text-3xl mb-2">ع</div>
                <div className="font-medium">العربية</div>
              </button>
              <button
                onClick={() => changeLanguage('en')}
                className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                  i18n.language === 'en'
                    ? 'border-primary-600 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/40 dark:to-purple-900/40 shadow-lg'
                    : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                }`}
              >
                <div className="text-3xl mb-2">EN</div>
                <div className="font-medium">English</div>
              </button>
            </div>
          </div>

          <div className="card bg-gray-50 dark:bg-gray-700">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold">{darkMode ? t('darkMode') : t('lightMode')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {t('themeDescription')}
                </p>
              </div>
              <button
                onClick={handleToggleDarkMode}
                className={`relative w-16 h-8 rounded-full transition-all ${
                  darkMode ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all flex items-center justify-center ${
                    darkMode ? 'right-1' : 'left-1'
                  }`}
                >
                  {darkMode ? <Moon className="w-4 h-4 text-gray-700" /> : <Sun className="w-4 h-4 text-yellow-500" />}
                </div>
              </button>
            </div>
          </div>

          <div className="card bg-gray-50 dark:bg-gray-700">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold">{t('soundEffects')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {t('soundDescription')}
                </p>
              </div>
              <button
                onClick={handleToggleSound}
                className={`relative w-16 h-8 rounded-full transition-all ${
                  soundEffects ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all flex items-center justify-center ${
                    soundEffects ? 'right-1' : 'left-1'
                  }`}
                >
                  {soundEffects ? <Volume2 className="w-4 h-4 text-gray-700" /> : <VolumeX className="w-4 h-4 text-gray-700" />}
                </div>
              </button>
            </div>
          </div>

          <div className="card bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-700">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold">{t('about')}</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              <strong>{t('appName')}</strong> - {t('appDescription')}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('developer')}: <strong>@rulerhmod</strong>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              {t('version')}: 1.0.0
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Settings
