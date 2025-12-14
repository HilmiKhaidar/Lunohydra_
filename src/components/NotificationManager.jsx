import React, { useEffect } from 'react'
import { useNotification } from '../hooks/useNotification'

const NotificationManager = ({ waterIntake, dailyGoal, streak }) => {
  const { 
    scheduleSmartReminders, 
    sendGoalAchievedNotification, 
    sendStreakNotification,
    isEnabled,
    permission 
  } = useNotification()

  // Track previous values to detect changes
  const [prevWaterIntake, setPrevWaterIntake] = React.useState(waterIntake)
  const [prevStreak, setPrevStreak] = React.useState(streak)
  const [goalAchievedToday, setGoalAchievedToday] = React.useState(false)

  // Schedule smart reminders based on current status
  useEffect(() => {
    if (isEnabled && permission === 'granted') {
      scheduleSmartReminders(waterIntake, dailyGoal, streak)
    }
  }, [waterIntake, dailyGoal, streak, isEnabled, permission])

  // Check for goal achievement
  useEffect(() => {
    const percentage = (waterIntake / dailyGoal) * 100
    const prevPercentage = (prevWaterIntake / dailyGoal) * 100
    
    // Goal just achieved
    if (percentage >= 100 && prevPercentage < 100 && !goalAchievedToday) {
      sendGoalAchievedNotification()
      setGoalAchievedToday(true)
    }
    
    setPrevWaterIntake(waterIntake)
  }, [waterIntake, dailyGoal, prevWaterIntake, goalAchievedToday])

  // Check for streak milestones
  useEffect(() => {
    if (streak > prevStreak && streak > 0) {
      sendStreakNotification(streak)
    }
    setPrevStreak(streak)
  }, [streak, prevStreak])

  // Reset goal achieved flag daily
  useEffect(() => {
    const checkDate = () => {
      const today = new Date().toDateString()
      const savedDate = localStorage.getItem('lunohydra-goal-achieved-date')
      
      if (savedDate !== today) {
        setGoalAchievedToday(false)
        localStorage.setItem('lunohydra-goal-achieved-date', today)
      }
    }

    checkDate()
    const interval = setInterval(checkDate, 60000) // Check every minute
    
    return () => clearInterval(interval)
  }, [])

  // This component doesn't render anything, it just manages notifications
  return null
}

export default NotificationManager