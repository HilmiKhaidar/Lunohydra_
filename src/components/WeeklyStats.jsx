import React from 'react'

const WeeklyStats = () => {
  const getWeeklyData = () => {
    const today = new Date()
    const weekData = []
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateString = date.toDateString()
      
      const dayIntake = localStorage.getItem(`lunohydra-${dateString}`)
      const intake = dayIntake ? parseInt(dayIntake) : 0
      
      weekData.push({
        day: date.toLocaleDateString('id-ID', { weekday: 'short' }),
        date: date.getDate(),
        intake,
        isToday: i === 0
      })
    }
    
    return weekData
  }

  const weekData = getWeeklyData()
  const maxIntake = Math.max(...weekData.map(d => d.intake), 2000)
  const avgIntake = Math.round(weekData.reduce((sum, d) => sum + d.intake, 0) / 7)

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Minggu Ini</h3>
        <div className="text-sm text-gray-600">
          Rata-rata: {avgIntake}ml
        </div>
      </div>

      <div className="space-y-3">
        {weekData.map((day, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-8 text-xs text-gray-600 text-center">
              <div className={day.isToday ? 'font-semibold text-brand-mint' : ''}>
                {day.day}
              </div>
              <div className="text-gray-400">{day.date}</div>
            </div>
            
            <div className="flex-1 bg-gray-100 rounded-full h-3 relative overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  day.isToday 
                    ? 'bg-gradient-to-r from-brand-mint to-brand-teal' 
                    : 'bg-gray-300'
                }`}
                style={{ 
                  width: `${Math.min((day.intake / maxIntake) * 100, 100)}%` 
                }}
              />
            </div>
            
            <div className="w-12 text-xs text-gray-600 text-right">
              {day.intake > 0 ? `${day.intake}ml` : '-'}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 text-center">
        <div className="text-xs text-gray-500">
          Konsistensi membangun kesadaran hidrasi yang baik
        </div>
      </div>
    </div>
  )
}

export default WeeklyStats