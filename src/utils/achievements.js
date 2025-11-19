import achievementsData from '../data/achievements.json'
import { getUserProgress, saveUserProgress } from './storage'

export const checkAchievements = (quizResults) => {
  const progress = getUserProgress()
  const newAchievements = []
  const unlockedIds = progress.achievements || []
  
  achievementsData.forEach(achievement => {
    if (unlockedIds.includes(achievement.id)) return
    
    let unlocked = false
    
    switch (achievement.condition.type) {
      case 'quizCount':
        unlocked = progress.completedQuizzes.length >= achievement.condition.value
        break
      
      case 'perfectScore':
        unlocked = quizResults.score === 100
        break
      
      case 'streak':
        unlocked = progress.streak >= achievement.condition.value
        break
      
      case 'completionTime':
        unlocked = quizResults.duration <= achievement.condition.value
        break
      
      case 'timeOfDay':
        const hour = new Date().getHours()
        if (achievement.condition.value === 'night') {
          unlocked = hour >= 0 && hour < 6
        } else if (achievement.condition.value === 'earlyMorning') {
          unlocked = hour >= 4 && hour < 6
        }
        break
    }
    
    if (unlocked) {
      newAchievements.push(achievement)
      unlockedIds.push(achievement.id)
      progress.totalPoints += achievement.points
    }
  })
  
  if (newAchievements.length > 0) {
    progress.achievements = unlockedIds
    saveUserProgress(progress)
  }
  
  return newAchievements
}

export const getUnlockedAchievements = () => {
  const progress = getUserProgress()
  const unlockedIds = progress.achievements || []
  return achievementsData.filter(a => unlockedIds.includes(a.id))
}

export const getAllAchievements = () => {
  return achievementsData
}
