import React, { useState, useEffect } from 'react'

const HydrationTips = () => {
  const [currentTip, setCurrentTip] = useState(0)

  const tips = [
    {
      title: "Mulai dengan Segelas Air",
      content: "Minum segelas air setelah bangun tidur membantu menghidrasi tubuh setelah berpuasa semalaman.",
      icon: (
        <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z"/>
        </svg>
      )
    },
    {
      title: "Dengarkan Tubuh Anda",
      content: "Rasa haus adalah sinyal alami tubuh. Jangan tunggu sampai sangat haus untuk minum air.",
      icon: (
        <svg className="w-8 h-8 text-brand-mint" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      title: "Air Putih Terbaik",
      content: "Air putih adalah pilihan terbaik untuk hidrasi. Hindari minuman berkafein berlebihan.",
      icon: (
        <svg className="w-8 h-8 text-brand-teal" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2s-2-.9-2-2V4c0-1.1.9-2 2-2zm6.5 8c0-3.31-2.69-6-6-6s-6 2.69-6 6c0 2.97 2.16 5.43 5 5.91V18H9v2h6v-2h-2.5v-2.09c2.84-.48 5-2.94 5-5.91z"/>
        </svg>
      )
    },
    {
      title: "Konsistensi Lebih Penting",
      content: "Minum air secara teratur sepanjang hari lebih baik daripada minum banyak sekaligus.",
      icon: (
        <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
        </svg>
      )
    },
    {
      title: "Perhatikan Sinyal Tubuh",
      content: "Tubuh memberikan sinyal ketika membutuhkan hidrasi. Pelajari dan dengarkan sinyal tersebut.",
      icon: (
        <svg className="w-8 h-8 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    },
    {
      title: "Aktivitas Butuh Lebih",
      content: "Saat berolahraga atau cuaca panas, tubuh membutuhkan lebih banyak air untuk mengganti yang hilang.",
      icon: (
        <svg className="w-8 h-8 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.28 2.97-.2 4.18-.72 1.84-2.23 3.04-4.01 3.66z"/>
        </svg>
      )
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length)
    }, 10000) // Change tip every 10 seconds

    return () => clearInterval(interval)
  }, [tips.length])

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length)
  }

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + tips.length) % tips.length)
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Tips Hidrasi</h3>
        <div className="flex space-x-1">
          <button
            onClick={prevTip}
            className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm"
          >
            ‹
          </button>
          <button
            onClick={nextTip}
            className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm"
          >
            ›
          </button>
        </div>
      </div>

      <div className="text-center">
        <div className="flex justify-center mb-3">{tips[currentTip].icon}</div>
        <h4 className="font-semibold text-gray-800 mb-2">
          {tips[currentTip].title}
        </h4>
        <p className="text-sm text-gray-600 leading-relaxed">
          {tips[currentTip].content}
        </p>
      </div>

      <div className="flex justify-center mt-4 space-x-1">
        {tips.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTip(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentTip ? 'bg-brand-mint' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default HydrationTips