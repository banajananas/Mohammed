const QuestionFillBlanks = ({ question, onAnswer, currentAnswer, language }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium mb-4">
        {language === 'ar' ? question.questionAr : question.questionEn}
      </h3>
      <input
        type="text"
        value={currentAnswer || ''}
        onChange={(e) => onAnswer(e.target.value)}
        placeholder={language === 'ar' ? 'اكتب الإجابة...' : 'Type the answer...'}
        className="input text-center text-lg font-medium"
      />
    </div>
  )
}

export default QuestionFillBlanks
