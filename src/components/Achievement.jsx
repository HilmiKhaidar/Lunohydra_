import React, { useState, useEffect } from 'react'

const Achievement = ({ waterIntake, dailyGoal, streak }) => {
  const [unlockedAchievements, setUnlockedAchievements] = useState([])
  const [newAchievement, setNewAchievement] = useState(null)

  const achievements = [
    {
      id: 'first_glass',
      title: 'Gelas Pertama',
      description: 'Minum air pertama hari ini',
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 2h14l-1 10c-.1 1.1-.9 2-2 2H8c-1.1 0-1.9-.9-2-2L5 2zm2.5 2l.8 8h7.4l.8-8h-9z"/>
        </svg>
      ),
      condition: () => waterIntake >= 250,
      points: 10
    },
    {
      id: 'half_goal',
      title: 'Setengah Jalan',
      description: 'Mencapai 50% target harian',
      icon: (
        <svg className="w-6 h-6 text-brand-mint" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
        </svg>
      ),
      condition: () => waterIntake >= dailyGoal * 0.5,
      points: 25
    },
    {
      id: 'daily_goal',
      title: 'Target Tercapai',
      description: 'Mencapai target harian',
      icon: (
        <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4-2.1 1.4L12 8l-3.1 2L6.8 8.6L7.7 14z"/>
        </svg>
      ),
      condition: () => waterIntake >= dailyGoal,
      points: 50
    },
    {
      id: 'streak_3',
      title: 'Konsisten 3 Hari',
      description: 'Mencapai target 3 hari berturut',
      icon: (
        <svg className="w-6 h-6 text-brand-mint" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      ),
      condition: () => streak >= 3,
      points: 75
    },
    {
      id: 'streak_7',
      title: 'Seminggu Berturut',
      description: 'Mencapai target 7 hari berturut',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2c1.1 0 2 .9 2 2 0 .74-.4 1.39-1 1.73V7h1c1.1 0 2 .9 2 2v1c0 .55-.45 1-1 1s-1-.45-1-1V9h-1v2.27c.6.34 1 .99 1 1.73 0 1.1-.9 2-2 2s-2-.9-2-2c0-.74.4-1.39 1-1.73V9H9v1c0 .55-.45 1-1 1s-1-.45-1-1V9c0-1.1.9-2 2-2h1V5.73c-.6-.34-1-.99-1-1.73 0-1.1.9-2 2-2z"/>
        </svg>
      ),
      condition: () => streak >= 7,
      points: 100
    },
    {
      id: 'over_achiever',
      title: 'Lebih dari Cukup',
      description: 'Minum 150% dari target harian',
      icon: (
        <svg className="w-6 h-6 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ),
      condition: () => waterIntake >= dailyGoal * 1.5,
      points: 100
    }
  ]

  useEffect(() => {
    const saved = localStorage.getItem('lunohydra-achievements')
    if (saved) {
      setUnlockedAchievements(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    checkAchievements()
  }, [waterIntake, dailyGoal, streak])

  const checkAchievements = () => {
    achievements.forEach(achievement => {
      if (achievement.condition() && !unlockedAchievements.includes(achievement.id)) {
        unlockAchievement(achievement)
      }
    })
  }

  const unlockAchievement = (achievement) => {
    const newUnlocked = [...unlockedAchievements, achievement.id]
    setUnlockedAchievements(newUnlocked)
    localStorage.setItem('lunohydra-achievements', JSON.stringify(newUnlocked))
    
    // Show achievement notification
    setNewAchievement(achievement)
    setTimeout(() => setNewAchievement(null), 3000)
  }

  const totalPoints = unlockedAchievements.reduce((total, id) => {
    const achievement = achievements.find(a => a.id === id)
    return total + (achievement?.points || 0)
  }, 0)

  const recentAchievements = achievements
    .filter(a => unlockedAchievements.includes(a.id))
    .slice(-3)

  return (
    <>
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Pencapaian</h3>
          <div className="text-sm text-brand-yellow font-medium">
            {totalPoints} poin
          </div>
        </div>

        <div className="space-y-3">
          {recentAchievements.length > 0 ? (
            recentAchievements.map(achievement => (
              <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-mint-50 rounded-lg">
                <div className="flex-shrink-0">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{achievement.title}</div>
                  <div className="text-sm text-gray-600">{achievement.description}</div>
                </div>
                <div className="text-xs text-brand-mint font-medium">
                  +{achievement.points}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4-2.1 1.4L12 8l-3.1 2L6.8 8.6L7.7 14z"/>
              </svg>
              <div className="text-sm">Mulai minum air untuk membuka pencapaian</div>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="text-xs text-gray-500 text-center">
            {unlockedAchievements.length} dari {achievements.length} pencapaian terbuka
          </div>
        </div>
      </div>

      {/* Achievement Notification */}
      {newAchievement && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-brand-mint text-white px-6 py-3 rounded-lg shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">{newAchievement.icon}</div>
              <div>
                <div className="font-bold">Pencapaian Baru!</div>
                <div className="text-sm">{newAchievement.title}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Achievement