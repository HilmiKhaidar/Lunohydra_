import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import WaterTracker from './components/WaterTracker'
import DailyProgress from './components/DailyProgress'
import HydrationHistory from './components/HydrationHistory'
import Settings from './components/Settings'
import WeeklyStats from './components/WeeklyStats'
import HydrationTips from './components/HydrationTips'
import QuickActions from './components/QuickActions'
import StreakCounter from './components/StreakCounter'
import Achievement from './components/Achievement'
import { useHydrationStreak } from './hooks/useHydrationStreak'

function App() {
  const [dailyGoal, setDailyGoal] = useState(2000) // ml
  const [waterIntake, setWaterIntake] = useState(0)
  const [intakeHistory, setIntakeHistory] = useState([])
  const [showSettings, setShowSettings] = useState(false)
  const { streak } = useHydrationStreak(waterIntake, dailyGoal)

  // Load data from localStorage
  useEffect(() => {
    const savedGoal = localStorage.getItem('lunohydra-goal')
    const savedIntake = localStorage.getItem('lunohydra-intake')
    const savedHistory = localStorage.getItem('lunohydra-history')
    const savedDate = localStorage.getItem('lunohydra-date')
    
    const today = new Date().toDateString()
    
    // Reset data if it's a new day
    if (savedDate !== today) {
      setWaterIntake(0)
      setIntakeHistory([])
      localStorage.setItem('lunohydra-date', today)
      localStorage.setItem('lunohydra-intake', '0')
      localStorage.setItem('lunohydra-history', '[]')
    } else {
      if (savedIntake) setWaterIntake(parseInt(savedIntake))
      if (savedHistory) setIntakeHistory(JSON.parse(savedHistory))
    }
    
    if (savedGoal) setDailyGoal(parseInt(savedGoal))
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('lunohydra-goal', dailyGoal.toString())
    localStorage.setItem('lunohydra-intake', waterIntake.toString())
    localStorage.setItem('lunohydra-history', JSON.stringify(intakeHistory))
    
    // Save daily data for streak calculation
    const today = new Date().toDateString()
    localStorage.setItem(`lunohydra-${today}`, waterIntake.toString())
  }, [dailyGoal, waterIntake, intakeHistory])

  const addWaterIntake = (amount) => {
    const newIntake = waterIntake + amount
    setWaterIntake(newIntake)
    
    const now = new Date()
    const newEntry = {
      id: Date.now(),
      amount,
      time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      timestamp: now.toISOString()
    }
    
    setIntakeHistory(prev => [newEntry, ...prev.slice(0, 9)]) // Keep last 10 entries
  }

  const resetDaily = () => {
    setWaterIntake(0)
    setIntakeHistory([])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSettingsClick={() => setShowSettings(true)} />
      
      {/* Mobile Layout */}
      <main className="lg:hidden max-w-md mx-auto px-4 py-6 space-y-6">
        <DailyProgress 
          current={waterIntake} 
          goal={dailyGoal}
          onGoalChange={setDailyGoal}
        />
        
        <QuickActions 
          onAddWater={addWaterIntake}
          waterIntake={waterIntake}
          dailyGoal={dailyGoal}
        />
        
        <WaterTracker onAddWater={addWaterIntake} />
        
        <StreakCounter 
          waterIntake={waterIntake}
          dailyGoal={dailyGoal}
        />
        
        <Achievement 
          waterIntake={waterIntake}
          dailyGoal={dailyGoal}
          streak={streak}
        />
        
        <WeeklyStats />
        
        <HydrationTips />
        
        <HydrationHistory 
          history={intakeHistory}
          onReset={resetDaily}
        />
      </main>

      {/* Desktop/Tablet Layout */}
      <main className="hidden lg:block max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Main Progress */}
          <div className="col-span-4 space-y-6">
            <DailyProgress 
              current={waterIntake} 
              goal={dailyGoal}
              onGoalChange={setDailyGoal}
            />
            
            <QuickActions 
              onAddWater={addWaterIntake}
              waterIntake={waterIntake}
              dailyGoal={dailyGoal}
            />
            
            <WaterTracker onAddWater={addWaterIntake} />
          </div>

          {/* Middle Column - Stats & Achievements */}
          <div className="col-span-4 space-y-6">
            <StreakCounter 
              waterIntake={waterIntake}
              dailyGoal={dailyGoal}
            />
            
            <Achievement 
              waterIntake={waterIntake}
              dailyGoal={dailyGoal}
              streak={streak}
            />
            
            <WeeklyStats />
          </div>

          {/* Right Column - Tips & History */}
          <div className="col-span-4 space-y-6">
            <HydrationTips />
            
            <HydrationHistory 
              history={intakeHistory}
              onReset={resetDaily}
            />
          </div>
        </div>
      </main>

      <Settings
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        dailyGoal={dailyGoal}
        onGoalChange={setDailyGoal}
      />
    </div>
  )
}

export default App