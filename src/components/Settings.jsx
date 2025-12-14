import React, { useState } from 'react'

const Settings = ({ isOpen, onClose, dailyGoal, onGoalChange }) => {
  const [tempGoal, setTempGoal] = useState(dailyGoal)
  const [reminderInterval, setReminderInterval] = useState(
    localStorage.getItem('lunohydra-reminder-interval') || '120'
  )

  const handleSave = () => {
    onGoalChange(tempGoal)
    localStorage.setItem('lunohydra-reminder-interval', reminderInterval)
    onClose()
  }

  const handleReset = () => {
    localStorage.clear()
    window.location.reload()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Pengaturan</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Daily Goal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Harian (ml)
              </label>
              <input
                type="number"
                value={tempGoal}
                onChange={(e) => setTempGoal(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                min="500"
                max="5000"
                step="250"
              />
              <p className="text-xs text-gray-500 mt-1">
                Rekomendasi: 2000-3000ml per hari
              </p>
            </div>

            {/* Reminder Interval */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Interval Pengingat (menit)
              </label>
              <select
                value={reminderInterval}
                onChange={(e) => setReminderInterval(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow"
              >
                <option value="60">1 jam</option>
                <option value="120">2 jam</option>
                <option value="180">3 jam</option>
                <option value="0">Tidak ada pengingat</option>
              </select>
            </div>

            {/* App Info */}
            <div className="pt-4 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 mb-3">Tentang Aplikasi</h3>
              <div className="text-sm text-gray-600 space-y-2">
                <p><strong>Lunohydra</strong> v1.0.0</p>
                <p>Department of Health Lunetix</p>
                <p>Aplikasi kesadaran hidrasi harian</p>
              </div>
            </div>

            {/* Reset Data */}
            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={handleReset}
                className="w-full py-2 text-red-600 hover:text-red-700 font-medium"
              >
                Reset Semua Data
              </button>
              <p className="text-xs text-gray-500 mt-1">
                Akan menghapus semua data dan pengaturan
              </p>
            </div>
          </div>

          <div className="flex space-x-3 mt-8">
            <button
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              className="flex-1 btn-primary"
            >
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings