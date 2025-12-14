import React, { useState, useEffect } from 'react'

const Notifications = ({ waterIntake, goal }) => {
  const [notifications, setNotifications] = useState([])
  const [permission, setPermission] = useState('default')

  useEffect(() => {
    // Check notification permission
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission()
      setPermission(result)
    }
  }

  const sendNotification = (title, body, icon = '💧') => {
    if (permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/vite.svg',
        badge: '/vite.svg'
      })
    }
  }

  // Gentle reminders based on time
  useEffect(() => {
    const now = new Date()
    const hour = now.getHours()
    const lastIntakeTime = localStorage.getItem('lunohydra-last-intake')
    const lastIntake = lastIntakeTime ? new Date(lastIntakeTime) : null
    
    // Check if it's been more than 2 hours since last intake
    if (lastIntake && (now - lastIntake) > 2 * 60 * 60 * 1000) {
      if (hour >= 8 && hour <= 20) { // Only during waking hours
        sendNotification(
          'Lunohydra Reminder',
          'Sudah lama tidak minum air. Yuk, hidrasi sebentar! 💧'
        )
      }
    }
  }, [permission])

  // Update last intake time when water is added
  useEffect(() => {
    if (waterIntake > 0) {
      localStorage.setItem('lunohydra-last-intake', new Date().toISOString())
    }
  }, [waterIntake])

  if (permission === 'default') {
    return (
      <div className="card bg-blue-50 border-blue-200">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">🔔</div>
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">Pengingat Hidrasi</h4>
            <p className="text-sm text-gray-600">
              Aktifkan notifikasi untuk pengingat minum air yang lembut
            </p>
          </div>
          <button
            onClick={requestPermission}
            className="btn-primary text-sm px-4 py-2"
          >
            Aktifkan
          </button>
        </div>
      </div>
    )
  }

  if (permission === 'denied') {
    return (
      <div className="card bg-gray-50 border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">🔕</div>
          <div className="flex-1">
            <h4 className="font-medium text-gray-600">Notifikasi Diblokir</h4>
            <p className="text-sm text-gray-500">
              Anda dapat mengaktifkan notifikasi melalui pengaturan browser
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card bg-green-50 border-green-200">
      <div className="flex items-center space-x-3">
        <div className="text-2xl">✅</div>
        <div className="flex-1">
          <h4 className="font-medium text-green-800">Pengingat Aktif</h4>
          <p className="text-sm text-green-600">
            Kami akan mengingatkan Anda untuk tetap terhidrasi
          </p>
        </div>
      </div>
    </div>
  )
}

export default Notifications