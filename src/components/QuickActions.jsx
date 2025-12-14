import React from 'react'

const QuickActions = ({ onAddWater, waterIntake, dailyGoal }) => {
  const percentage = Math.min((waterIntake / dailyGoal) * 100, 100)
  const isGoalReached = waterIntake >= dailyGoal

  const quickActions = [
    {
      amount: 250,
      label: 'Gelas',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 2h14l-1 10c-.1 1.1-.9 2-2 2H8c-1.1 0-1.9-.9-2-2L5 2zm2.5 2l.8 8h7.4l.8-8h-9z"/>
        </svg>
      ),
      color: 'bg-blue-100 hover:bg-blue-200 text-blue-700'
    },
    {
      amount: 500,
      label: 'Botol',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 2v2H8c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h8c.55 0 1-.45 1-1V5c0-.55-.45-1-1-1h-1V2H9zm1 2h4v2h-4V4zm-2 4v14c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V8H8z"/>
        </svg>
      ),
      color: 'bg-mint-100 hover:bg-mint-200 text-brand-mint'
    }
  ]

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Aksi Cepat</h3>
        <div className="text-sm text-gray-500">
          {Math.round(percentage)}% dari target
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {quickActions.map((action) => (
          <button
            key={action.amount}
            onClick={() => onAddWater(action.amount)}
            className={`flex items-center justify-center space-x-2 p-3 rounded-lg transition-colors ${action.color}`}
          >
            <div className="flex-shrink-0">{action.icon}</div>
            <div className="text-left">
              <div className="font-medium">{action.label}</div>
              <div className="text-xs opacity-75">{action.amount}ml</div>
            </div>
          </button>
        ))}
      </div>

      {isGoalReached && (
        <div className="text-center p-3 bg-mint-50 rounded-lg flex items-center justify-center space-x-2">
          <svg className="w-5 h-5 text-brand-mint" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
          </svg>
          <div>
            <div className="text-brand-mint font-medium">
              Target harian tercapai!
            </div>
            <div className="text-sm text-brand-mint mt-1">
              Tetap jaga hidrasi sepanjang hari
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default QuickActions