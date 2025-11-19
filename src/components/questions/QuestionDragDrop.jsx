import { useState, useEffect } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'

const QuestionDragDrop = ({ question, onAnswer, currentAnswer, language }) => {
  const [items, setItems] = useState(() => {
    if (currentAnswer) return currentAnswer
    return [...question.items].sort(() => Math.random() - 0.5)
  })

  useEffect(() => {
    onAnswer(items)
  }, [items])

  const handleDragEnd = (result) => {
    if (!result.destination) return

    const newItems = Array.from(items)
    const [removed] = newItems.splice(result.source.index, 1)
    newItems.splice(result.destination.index, 0, removed)

    setItems(newItems)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium mb-4">
        {language === 'ar' ? question.questionAr : question.questionEn}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        {language === 'ar' ? 'اسحب العناصر لترتيبها بالشكل الصحيح' : 'Drag items to arrange them correctly'}
      </p>
      
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="items">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`space-y-2 p-4 rounded-lg border-2 border-dashed ${
                snapshot.isDraggingOver
                  ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              {items.map((item, index) => (
                <Draggable key={item.id} draggableId={item.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`p-4 bg-white dark:bg-gray-700 rounded-lg border shadow-sm ${
                        snapshot.isDragging
                          ? 'border-primary-600 shadow-lg rotate-2'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">☰</span>
                        <span className="font-medium">{index + 1}.</span>
                        <span>{language === 'ar' ? item.textAr : item.textEn}</span>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  )
}

export default QuestionDragDrop
