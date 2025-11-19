import { motion } from 'framer-motion'
import { playClickSound } from '../../utils/sounds'

const QuestionTrueFalse = ({ question, onAnswer, currentAnswer, language }) => {
  const handleSelect = (value) => {
    playClickSound()
    onAnswer(value)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium mb-4">
        {language === 'ar' ? question.questionAr : question.questionEn}
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => handleSelect(true)}
          className={`p-6 rounded-lg border-2 transition-all ${
            currentAnswer === true
              ? 'border-green-600 bg-green-50 dark:bg-green-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-green-400 bg-white dark:bg-gray-700'
          }`}
        >
          <div className="text-4xl mb-2">✓</div>
          <div className="font-medium">{language === 'ar' ? 'صح' : 'True'}</div>
        </motion.button>
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          onClick={() => handleSelect(false)}
          className={`p-6 rounded-lg border-2 transition-all ${
            currentAnswer === false
              ? 'border-red-600 bg-red-50 dark:bg-red-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-red-400 bg-white dark:bg-gray-700'
          }`}
        >
          <div className="text-4xl mb-2">✗</div>
          <div className="font-medium">{language === 'ar' ? 'خطأ' : 'False'}</div>
        </motion.button>
      </div>
    </div>
  )
}

export default QuestionTrueFalse
