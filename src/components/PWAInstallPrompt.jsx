import React, { useState, useEffect } from 'react'
import { usePWA } from '../hooks/usePWA'

const PWAInstallPrompt = () => {
  const { isInstallable, isInstalled, installApp, getInstallInstructions } = usePWA()
  const [showPrompt, setShowPrompt] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Show install prompt after user has used the app for a while
    const isDismissed = localStorage.getItem('lunohydra-install-prompt-dismissed')
    const installPromptShown = localStorage.getItem('lunohydra-install-prompt-shown')
    
    if (isInstallable && !isInstalled && !isDismissed && !installPromptShown) {
      // Show after 2 minutes of usage
      const timer = setTimeout(() => {
        setShowPrompt(true)
        localStorage.setItem('lunohydra-install-prompt-shown', 'true')
      }, 120000)
      
      return () => clearTimeout(timer)
    }
  }, [isInstallable, isInstalled])

  const handleInstall = async () => {
    const success = await installApp()
    if (success) {
      setShowPrompt(false)
    } else {
      // Show manual instructions if automatic install fails
      setShowInstructions(true)
    }
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    setDismissed(true)
    localStorage.setItem('lunohydra-install-prompt-dismissed', 'true')
  }

  const handleShowInstructions = () => {
    setShowPrompt(false)
    setShowInstructions(true)
  }

  const instructions = getInstallInstructions()

  if (isInstalled || dismissed) return null

  return (
    <>
      {/* Install Prompt */}
      {showPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-yellow to-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Install Lunohydra
            </h3>
            
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              Install aplikasi ke home screen untuk akses cepat dan pengalaman yang lebih baik. Dapatkan notifikasi pengingat hidrasi!
            </p>

            <div className="space-y-3">
              <button
                onClick={handleInstall}
                className="w-full btn-primary"
              >
                Install Sekarang
              </button>
              
              <div className="flex space-x-2">
                <button
                  onClick={handleShowInstructions}
                  className="flex-1 btn-secondary text-sm"
                >
                  Cara Install
                </button>
                <button
                  onClick={handleDismiss}
                  className="flex-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Nanti Saja
                </button>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <span>Offline ready</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span>Native experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manual Instructions */}
      {showInstructions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">{instructions.icon}</div>
              <h3 className="text-lg font-bold text-gray-900">
                Cara Install di {instructions.platform}
              </h3>
            </div>
            
            <div className="space-y-3 mb-6">
              {instructions.steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-brand-yellow text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-sm text-gray-700">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
              <p className="text-xs text-blue-700">
                💡 Setelah diinstall, Lunohydra akan muncul di home screen seperti aplikasi native dan bisa digunakan offline!
              </p>
            </div>

            <button
              onClick={() => setShowInstructions(false)}
              className="w-full btn-primary"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default PWAInstallPrompt