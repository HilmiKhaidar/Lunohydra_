import React, { useState } from 'react'

const DailyProgress = ({ current, goal, onGoalChange }) => {
  const [isEditingGoal, setIsEditingGoal] = useState(false)
  const [tempGoal, setTempGoal] = useState(goal)
  
  const percentage = Math.min((current / goal) * 100, 100)
  const isGoalReached = current >= goal

  const handleGoalSave = () => {
    if (tempGoal > 0) {
      onGoalChange(tempGoal)
      setIsEditingGoal(false)
    }
  }

  return (
    <div className="card">
      <div className="text-center mb-6">
        <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-2">Progres Hidrasi</h2>
        <p className="text-gray-600">Kesadaran hidrasi dalam setiap teguk</p>
      </div>

      {/* Circular Progress */}
      <div className="relative w-48 h-48 lg:w-56 lg:h-56 mx-auto mb-6">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#F3F4F6"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.827} 282.7`}
            className="transition-all duration-500 ease-out"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-3xl lg:text-4xl font-bold text-gray-800">{current}</div>
          <div className="text-sm lg:text-base text-gray-600">ml</div>
          <div className="text-xs lg:text-sm text-gray-500 mt-1">{Math.round(percentage)}%</div>
        </div>
      </div>

      {/* Goal Setting */}
      <div className="text-center">
        {isEditingGoal ? (
          <div className="flex items-center justify-center space-x-2">
            <span className="text-gray-600">Target:</span>
            <input
              type="number"
              value={tempGoal}
              onChange={(e) => setTempGoal(parseInt(e.target.value) || 0)}
              className="w-20 px-2 py-1 text-center border border-gray-300 rounded"
              min="500"
              max="5000"
              step="250"
            />
            <span className="text-gray-600">ml</span>
            <button
              onClick={handleGoalSave}
              className="text-brand-mint hover:text-mint-600 font-medium"
            >
              ✓
            </button>
            <button
              onClick={() => {
                setTempGoal(goal)
                setIsEditingGoal(false)
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <span className="text-gray-600">Target: {goal} ml</span>
            <button
              onClick={() => setIsEditingGoal(true)}
              className="text-brand-mint hover:text-mint-600 text-sm"
            >
              ubah
            </button>
          </div>
        )}
        
        {isGoalReached && (
          <div className="mt-3 flex items-center justify-center space-x-2 text-brand-mint font-medium">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
            </svg>
            <span>Luar biasa! Target tercapai</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default DailyProgress