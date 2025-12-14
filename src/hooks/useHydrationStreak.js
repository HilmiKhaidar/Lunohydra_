import { useState, useEffect } from 'react'

export const useHydrationStreak = (waterIntake, dailyGoal) => {
  const [streak, setStreak] = useState(0)
  const [longestStreak, setLongestStreak] = useState(0)

  useEffect(() => {
    calculateStreak()
  }, [waterIntake, dailyGoal])

  const calculateStreak = () => {
    const today = new Date()
    let currentStreak = 0
    let maxStreak = 0
    let tempStreak = 0

    // Check last 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateString = date.toDateString()
      
      const dayIntake = localStorage.getItem(`lunohydra-${dateString}`)
      const intake = dayIntake ? parseInt(dayIntake) : 0
      
      if (intake >= dailyGoal) {
        tempStreak++
        if (i === 0) {
          // Today counts towards current streak
          currentStreak = tempStreak
        }
      } else {
        if (tempStreak > maxStreak) {
          maxStreak = tempStreak
        }
        if (i === 0) {
          // Today doesn't meet goal, so current streak is 0
          currentStreak = 0
        }
        tempStreak = 0
      }
    }

    // Check if current temp streak is the longest
    if (tempStreak > maxStreak) {
      maxStreak = tempStreak
    }

    setStreak(currentStreak)
    setLongestStreak(maxStreak)
  }

  return { streak, longestStreak }
}