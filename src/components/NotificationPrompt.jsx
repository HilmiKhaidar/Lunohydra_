import React, { useState, useEffect } from 'react'
import { useNotification } from '../hooks/useNotification'

const NotificationPrompt = () => {
  const { permission, isEnabled, enableNotifications } = useNotification()
  const [showPrompt, setShowPrompt] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Show prompt if notifications are not enabled and not dismissed
    const isDismissed = localStorage.getItem('lunohydra-notification-prompt-dismissed')
    const shouldShow = permission !== 'granted' && !isEnabled && !isDismissed
    
    if (shouldShow) {
      // Show after 30 seconds of app usage
      const timer = setTimeout(() => {
        setShowPrompt(true)
      }, 30000)
      
      return () => clearTimeout(timer)
    }
  }, [permission, isEnabled])

  const handleEnable = async () => {
    const success = await enableNotifications()
    if (success) {
      setShowPrompt(false)
    }
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    setDismissed(true)
    localStorage.setItem('lunohydra-notification-prompt-dismissed', 'true')
  }

  const handleRemindLater = () => {
    setShowPrompt(false)
    // Show again after 1 hour
    setTimeout(() => {
      setShowPrompt(true)
    }, 60 * 60 * 1000)
  }

  if (!showPrompt || dismissed) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-sm w-full p-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-brand-yellow to-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-5 5v-5zM4.868 19.718A8.97 8.97 0 0012 21a8.97 8.97 0 007.132-1.282M4.868 19.718A8.97 8.97 0 013 12a8.97 8.97 0 011.282-7.132M4.868 19.718l1.414-1.414M19.132 4.282A8.97 8.97 0 0012 3a8.97 8.97 0 00-7.132 1.282m14.264 0A8.97 8.97 0 0121 12a8.97 8.97 0 01-1.282 7.132m0 0l-1.414-1.414" />
          </svg>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Aktifkan Pengingat Cerdas
        </h3>
        
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          Dapatkan pengingat hidrasi di jam sibuk (9-11, 14-17) dan jaga streak Anda dengan notifikasi yang tidak mengganggu.
        </p>

        <div className="space-y-3">
          <button
            onClick={handleEnable}
            className="w-full btn-primary"
          >
            Aktifkan Sekarang
          </button>
          
          <div className="flex space-x-2">
            <button
              onClick={handleRemindLater}
              className="flex-1 btn-secondary text-sm"
            >
              Nanti Saja
            </button>
            <button
              onClick={handleDismiss}
              className="flex-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Jangan Tampilkan
            </button>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span>Smart timing</span>
            </div>
            <div className="flex items-center space-x-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span>Streak protection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationPrompt