import { motion } from 'framer-motion'
import { playClickSound } from '../../utils/sounds'

const QuestionMultipleChoice = ({ question, onAnswer, currentAnswer, language }) => {
  const handleSelect = (optionId) => {
    playClickSound()
    onAnswer(optionId)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium mb-4">
        {language === 'ar' ? question.questionAr : question.questionEn}
      </h3>
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleSelect(option.id)}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
              currentAnswer === option.id
                ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 bg-white dark:bg-gray-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                currentAnswer === option.id
                  ? 'border-primary-600 bg-primary-600'
                  : 'border-gray-400'
              }`}>
                {currentAnswer === option.id && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <span>{language === 'ar' ? option.textAr : option.textEn}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export default QuestionMultipleChoice
