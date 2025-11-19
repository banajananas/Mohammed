import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { playAchievementSound } from '../utils/sounds'

const Achievement = ({ achievement }) => {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    playAchievementSound()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -100, scale: 0.8 }}
      className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-96 max-w-[90vw]"
    >
      <div className="card bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/40 dark:to-orange-900/40 border-2 border-yellow-400 dark:border-yellow-600 shadow-2xl">
        <div className="text-center">
          <motion.div
            animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5 }}
            className="text-6xl mb-3"
          >
            {achievement.icon}
          </motion.div>
          <h3 className="text-xl font-bold text-yellow-800 dark:text-yellow-300 mb-2">
            {t('achievement')}
          </h3>
          <p className="font-bold text-lg mb-1">
            {i18n.language === 'ar' ? achievement.nameAr : achievement.nameEn}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {i18n.language === 'ar' ? achievement.descriptionAr : achievement.descriptionEn}
          </p>
          <div className="text-primary-600 font-bold">
            +{achievement.points} {t('points')}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Achievement
