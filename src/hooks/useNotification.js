import { useState, useEffect } from 'react'

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission)
  const [isEnabled, setIsEnabled] = useState(false)

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
      const savedEnabled = localStorage.getItem('lunohydra-notifications-enabled')
      setIsEnabled(savedEnabled === 'true')
    }
  }, [])

  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission()
      setPermission(result)
      return result
    }
    return 'denied'
  }

  const enableNotifications = async () => {
    const result = await requestPermission()
    if (result === 'granted') {
      setIsEnabled(true)
      localStorage.setItem('lunohydra-notifications-enabled', 'true')
      return true
    }
    return false
  }

  const disableNotifications = () => {
    setIsEnabled(false)
    localStorage.setItem('lunohydra-notifications-enabled', 'false')
  }

  const showNotification = (title, options = {}) => {
    if (permission === 'granted' && isEnabled) {
      const notification = new Notification(title, {
        icon: '/vite.svg',
        badge: '/vite.svg',
        requireInteraction: false,
        silent: false,
        ...options
      })

      // Auto close after 5 seconds
      setTimeout(() => {
        notification.close()
      }, 5000)

      return notification
    }
  }

  const getMotivationalMessage = (waterIntake, dailyGoal, streak) => {
    const percentage = (waterIntake / dailyGoal) * 100
    const messages = {
      low: [
        "Ayo mulai hari dengan segelas air segar! 💧",
        "Tubuh butuh hidrasi, jangan lupa minum ya! 🌊",
        "Hidrasi adalah kunci kesehatan, mari minum air! 💙",
        "Segar kan hari dengan air putih yang cukup! ✨"
      ],
      medium: [
        "Bagus! Sudah setengah jalan, terus semangat! 🎯",
        "Progress bagus! Jangan berhenti di tengah jalan! 💪",
        "Keren! Tinggal sedikit lagi mencapai target! 🚀",
        "Hebat! Konsistensi adalah kunci kesuksesan! ⭐"
      ],
      high: [
        "Luar biasa! Hampir mencapai target harian! 🏆",
        "Fantastic! Sedikit lagi target tercapai! 🎉",
        "Amazing! Kamu hampir sampai finish line! 🏁",
        "Excellent! Jaga momentum sampai akhir! 💎"
      ],
      streak: [
        `Jangan putus streak ${streak} hari! Minum sekarang! 🔥`,
        `Streak ${streak} hari dalam bahaya! Ayo minum! ⚡`,
        `Pertahankan streak ${streak} hari yang luar biasa! 💫`,
        `${streak} hari berturut-turut! Jangan sia-siakan! 🌟`
      ]
    }

    if (streak > 0 && percentage < 80) {
      return messages.streak[Math.floor(Math.random() * messages.streak.length)]
    } else if (percentage < 30) {
      return messages.low[Math.floor(Math.random() * messages.low.length)]
    } else if (percentage < 70) {
      return messages.medium[Math.floor(Math.random() * messages.medium.length)]
    } else {
      return messages.high[Math.floor(Math.random() * messages.high.length)]
    }
  }

  const scheduleSmartReminders = (waterIntake, dailyGoal, streak) => {
    if (!isEnabled || permission !== 'granted') return

    const now = new Date()
    const hour = now.getHours()
    const minute = now.getMinutes()

    // Clear existing timeouts
    const existingTimeouts = JSON.parse(localStorage.getItem('lunohydra-timeouts') || '[]')
    existingTimeouts.forEach(timeoutId => clearTimeout(timeoutId))

    const newTimeouts = []

    // Busy hours reminders: 9-11 AM and 2-5 PM
    const busyHours = [
      { start: 9, end: 11, interval: 45 }, // Every 45 minutes in morning
      { start: 14, end: 17, interval: 60 } // Every hour in afternoon
    ]

    busyHours.forEach(({ start, end, interval }) => {
      if (hour >= start && hour < end) {
        // Schedule next reminder
        const nextReminderMinutes = interval - (minute % interval)
        const timeoutId = setTimeout(() => {
          const message = getMotivationalMessage(waterIntake, dailyGoal, streak)
          showNotification('Lunohydra - Waktunya Hidrasi! 💧', {
            body: message,
            tag: 'busy-hour-reminder'
          })
        }, nextReminderMinutes * 60 * 1000)
        
        newTimeouts.push(timeoutId)
      }
    })

    // Evening streak reminder (7 PM)
    if (hour < 19) {
      const eveningTime = new Date()
      eveningTime.setHours(19, 0, 0, 0)
      const timeUntilEvening = eveningTime.getTime() - now.getTime()
      
      if (timeUntilEvening > 0) {
        const timeoutId = setTimeout(() => {
          const percentage = (waterIntake / dailyGoal) * 100
          if (percentage < 80) {
            const message = streak > 0 
              ? `Streak ${streak} hari dalam bahaya! Masih ada waktu untuk minum air! 🔥`
              : 'Malam sudah tiba, jangan lupa selesaikan target hidrasi hari ini! 🌙'
            
            showNotification('Lunohydra - Peringatan Streak! ⚠️', {
              body: message,
              tag: 'evening-streak-reminder',
              requireInteraction: true
            })
          }
        }, timeUntilEvening)
        
        newTimeouts.push(timeoutId)
      }
    }

    // Low intake emergency reminder
    const percentage = (waterIntake / dailyGoal) * 100
    if (percentage < 25 && hour >= 12) {
      const timeoutId = setTimeout(() => {
        showNotification('Lunohydra - Peringatan Hidrasi! 🚨', {
          body: 'Asupan air masih sangat kurang! Tubuh butuh hidrasi sekarang!',
          tag: 'emergency-reminder',
          requireInteraction: true
        })
      }, 5 * 60 * 1000) // 5 minutes
      
      newTimeouts.push(timeoutId)
    }

    localStorage.setItem('lunohydra-timeouts', JSON.stringify(newTimeouts))
  }

  const sendGoalAchievedNotification = () => {
    if (isEnabled && permission === 'granted') {
      showNotification('Lunohydra - Target Tercapai! 🎉', {
        body: 'Selamat! Anda telah mencapai target hidrasi hari ini. Tubuh berterima kasih!',
        tag: 'goal-achieved'
      })
    }
  }

  const sendStreakNotification = (streak) => {
    if (isEnabled && permission === 'granted' && streak > 0) {
      const messages = {
        1: 'Hari pertama streak dimulai! 🌱',
        3: 'Streak 3 hari! Konsistensi yang bagus! 🔥',
        7: 'Seminggu berturut-turut! Luar biasa! 🏆',
        14: 'Dua minggu streak! Anda amazing! ⭐',
        30: 'Sebulan penuh! Anda adalah hydration champion! 👑'
      }

      if (messages[streak]) {
        showNotification('Lunohydra - Streak Achievement! 🎯', {
          body: messages[streak],
          tag: 'streak-achievement'
        })
      }
    }
  }

  return {
    permission,
    isEnabled,
    requestPermission,
    enableNotifications,
    disableNotifications,
    showNotification,
    scheduleSmartReminders,
    sendGoalAchievedNotification,
    sendStreakNotification,
    getMotivationalMessage
  }
}