import React from 'react'
import { useHydrationStreak } from '../hooks/useHydrationStreak'

const StreakCounter = ({ waterIntake, dailyGoal }) => {
  const { streak, longestStreak } = useHydrationStreak(waterIntake, dailyGoal)
  const isGoalReached = waterIntake >= dailyGoal

  return (
    <div className="card">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Konsistensi Hidrasi
        </h3>
        
        <div className="flex items-center justify-center space-x-8">
          {/* Current Streak */}
          <div className="text-center">
            <div className="text-3xl font-bold text-brand-mint mb-1">
              {streak}
            </div>
            <div className="text-sm text-gray-600">Hari berturut</div>
            <div className="text-xs text-gray-500">saat ini</div>
          </div>
          
          {/* Streak Icon */}
          <div className="flex items-center justify-center w-16 h-16">
            {streak >= 7 ? (
              <svg className="w-10 h-10 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c1.1 0 2 .9 2 2 0 .74-.4 1.39-1 1.73V7h1c1.1 0 2 .9 2 2v1c0 .55-.45 1-1 1s-1-.45-1-1V9h-1v2.27c.6.34 1 .99 1 1.73 0 1.1-.9 2-2 2s-2-.9-2-2c0-.74.4-1.39 1-1.73V9H9v1c0 .55-.45 1-1 1s-1-.45-1-1V9c0-1.1.9-2 2-2h1V5.73c-.6-.34-1-.99-1-1.73 0-1.1.9-2 2-2z"/>
              </svg>
            ) : streak >= 3 ? (
              <svg className="w-10 h-10 text-brand-mint" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
            ) : (
              <svg className="w-10 h-10 text-brand-teal" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2s-2-.9-2-2V4c0-1.1.9-2 2-2zm6.5 8c0-3.31-2.69-6-6-6s-6 2.69-6 6c0 2.97 2.16 5.43 5 5.91V18H9v2h6v-2h-2.5v-2.09c2.84-.48 5-2.94 5-5.91z"/>
              </svg>
            )}
          </div>
          
          {/* Longest Streak */}
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600 mb-1">
              {longestStreak}
            </div>
            <div className="text-sm text-gray-600">Terpanjang</div>
            <div className="text-xs text-gray-500">sepanjang masa</div>
          </div>
        </div>

        {/* Status Message */}
        <div className="mt-4 p-3 rounded-lg">
          {isGoalReached ? (
            <div className="text-brand-mint bg-mint-50 flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
              </svg>
              <div>
                <div className="font-medium">Luar biasa! Hari ini terhitung</div>
                <div className="text-sm mt-1">Konsistensi adalah kunci kesadaran</div>
              </div>
            </div>
          ) : (
            <div className="text-brand-teal bg-teal-50 flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 14h-2V9h2m0 9h-2v-2h2M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
              </svg>
              <div>
                <div className="font-medium">Terus semangat!</div>
                <div className="text-sm mt-1">
                  {dailyGoal - waterIntake}ml lagi untuk melengkapi hari ini
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Streak Milestones */}
        {streak > 0 && (
          <div className="mt-4 text-xs text-gray-500 flex items-center justify-center space-x-1">
            {streak >= 30 && (
              <>
                <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4-2.1 1.4L12 8l-3.1 2L6.8 8.6L7.7 14z"/>
                </svg>
                <span>Master Hidrasi!</span>
              </>
            )}
            {streak >= 14 && streak < 30 && (
              <>
                <svg className="w-4 h-4 text-brand-mint" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                <span>Konsisten banget!</span>
              </>
            )}
            {streak >= 7 && streak < 14 && (
              <>
                <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c1.1 0 2 .9 2 2 0 .74-.4 1.39-1 1.73V7h1c1.1 0 2 .9 2 2v1c0 .55-.45 1-1 1s-1-.45-1-1V9h-1v2.27c.6.34 1 .99 1 1.73 0 1.1-.9 2-2 2s-2-.9-2-2c0-.74.4-1.39 1-1.73V9H9v1c0 .55-.45 1-1 1s-1-.45-1-1V9c0-1.1.9-2 2-2h1V5.73c-.6-.34-1-.99-1-1.73 0-1.1.9-2 2-2z"/>
                </svg>
                <span>Seminggu berturut!</span>
              </>
            )}
            {streak >= 3 && streak < 7 && (
              <>
                <svg className="w-4 h-4 text-brand-mint" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                <span>Mulai konsisten!</span>
              </>
            )}
            {streak < 3 && (
              <>
                <svg className="w-4 h-4 text-brand-teal" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2s-2-.9-2-2V4c0-1.1.9-2 2-2zm6.5 8c0-3.31-2.69-6-6-6s-6 2.69-6 6c0 2.97 2.16 5.43 5 5.91V18H9v2h6v-2h-2.5v-2.09c2.84-.48 5-2.94 5-5.91z"/>
                </svg>
                <span>Terus semangat!</span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default StreakCounter