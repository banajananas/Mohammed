const QuestionOpenEnded = ({ question, onAnswer, currentAnswer, language }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium mb-4">
        {language === 'ar' ? question.questionAr : question.questionEn}
      </h3>
      <textarea
        value={currentAnswer || ''}
        onChange={(e) => onAnswer(e.target.value)}
        placeholder={language === 'ar' ? 'اكتب إجابتك هنا...' : 'Type your answer here...'}
        className="input min-h-[150px] resize-y"
      />
      {currentAnswer && (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {currentAnswer.split(' ').length} {language === 'ar' ? 'كلمة' : 'words'}
        </p>
      )}
    </div>
  )
}

export default QuestionOpenEnded
