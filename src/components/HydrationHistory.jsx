import React from 'react'

const HydrationHistory = ({ history, onReset }) => {
  const totalToday = history.reduce((sum, entry) => sum + entry.amount, 0)

  if (history.length === 0) {
    return (
      <div className="card text-center">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} 
                  d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-600 mb-2">Belum ada catatan hari ini</h3>
        <p className="text-sm text-gray-500">Mulai catat asupan air untuk membangun kesadaran hidrasi</p>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Catatan Hari Ini</h3>
        <button
          onClick={onReset}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors"
        >
          Reset
        </button>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {history.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-gradient-to-br from-brand-mint to-brand-teal rounded-full"></div>
              <div>
                <span className="font-medium text-gray-800">{entry.amount} ml</span>
                <span className="text-sm text-gray-600 ml-2">{entry.time}</span>
              </div>
            </div>
            <div className="text-xs text-gray-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
              </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 text-center">
        <p className="text-sm text-gray-600">
          Total hari ini: <span className="font-semibold text-gray-800">{totalToday} ml</span>
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {history.length} kali minum
        </p>
      </div>
    </div>
  )
}

export default HydrationHistory