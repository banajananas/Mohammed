const beep = (frequency = 520, duration = 200, volume = 0.3) => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)

  gainNode.gain.value = volume
  oscillator.frequency.value = frequency
  oscillator.type = 'sine'

  oscillator.start(audioContext.currentTime)
  oscillator.stop(audioContext.currentTime + duration / 1000)
}

export const playCorrectSound = () => {
  const enabled = localStorage.getItem('soundEffects')
  if (enabled === 'false') return
  
  beep(800, 150, 0.2)
  setTimeout(() => beep(1000, 150, 0.2), 100)
}

export const playWrongSound = () => {
  const enabled = localStorage.getItem('soundEffects')
  if (enabled === 'false') return
  
  beep(300, 200, 0.2)
  setTimeout(() => beep(250, 200, 0.2), 150)
}

export const playClickSound = () => {
  const enabled = localStorage.getItem('soundEffects')
  if (enabled === 'false') return
  
  beep(600, 50, 0.1)
}

export const playAchievementSound = () => {
  const enabled = localStorage.getItem('soundEffects')
  if (enabled === 'false') return
  
  beep(600, 100, 0.2)
  setTimeout(() => beep(700, 100, 0.2), 100)
  setTimeout(() => beep(800, 200, 0.2), 200)
}
