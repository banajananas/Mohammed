export const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

export const getFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return defaultValue
  }
}

export const getUserProgress = () => {
  return getFromLocalStorage('userProgress', {
    completedQuizzes: [],
    totalPoints: 0,
    level: 1,
    achievements: [],
    streak: 0,
    lastQuizDate: null,
    quizHistory: []
  })
}

export const saveUserProgress = (progress) => {
  saveToLocalStorage('userProgress', progress)
}

export const addQuizResult = (quizId, results) => {
  const progress = getUserProgress()
  const now = new Date()
  
  const quizResult = {
    quizId,
    date: now.toISOString(),
    score: results.score,
    totalQuestions: results.totalQuestions,
    correctAnswers: results.correctAnswers,
    duration: results.duration,
    timestamp: now.getTime()
  }
  
  progress.quizHistory = progress.quizHistory || []
  progress.quizHistory.unshift(quizResult)
  
  if (!progress.completedQuizzes.includes(quizId)) {
    progress.completedQuizzes.push(quizId)
  }
  
  progress.totalPoints += results.pointsEarned
  
  const lastDate = progress.lastQuizDate ? new Date(progress.lastQuizDate) : null
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  
  if (lastDate) {
    const lastQuizDay = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate())
    const diffDays = Math.floor((today - lastQuizDay) / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) {
      progress.streak = (progress.streak || 0) + 1
    } else if (diffDays > 1) {
      progress.streak = 1
    }
  } else {
    progress.streak = 1
  }
  
  progress.lastQuizDate = now.toISOString()
  
  progress.level = Math.floor(progress.totalPoints / 500) + 1
  
  saveUserProgress(progress)
  return progress
}

export const getLeaderboard = () => {
  return getFromLocalStorage('leaderboard', [])
}

export const updateLeaderboard = (username, score, points) => {
  const leaderboard = getLeaderboard()
  const existingIndex = leaderboard.findIndex(entry => entry.username === username)
  
  if (existingIndex >= 0) {
    leaderboard[existingIndex].totalScore += score
    leaderboard[existingIndex].totalPoints += points
    leaderboard[existingIndex].quizzesTaken += 1
  } else {
    leaderboard.push({
      username,
      totalScore: score,
      totalPoints: points,
      quizzesTaken: 1,
      lastActive: new Date().toISOString()
    })
  }
  
  leaderboard.sort((a, b) => b.totalPoints - a.totalPoints)
  saveToLocalStorage('leaderboard', leaderboard.slice(0, 100))
}
