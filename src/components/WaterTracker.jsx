import React from 'react'
import { GlassIcon, BottleIcon, LargeBottleIcon, DropletIcon, CupIcon } from './Icons'

const WaterTracker = ({ onAddWater }) => {
  const quickAmounts = [
    { amount: 250, label: '1 Gelas', icon: GlassIcon },
    { amount: 500, label: '1 Botol', icon: BottleIcon },
    { amount: 750, label: '1 Botol Besar', icon: LargeBottleIcon },
    { amount: 100, label: 'Sedikit', icon: DropletIcon },
    { amount: 200, label: '1 Cangkir', icon: CupIcon },
    { amount: 1000, label: '1 Liter', icon: LargeBottleIcon }
  ]

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
        Catat Asupan Air
      </h3>
      
      <div className="grid grid-cols-3 lg:grid-cols-2 gap-2 lg:gap-3">
        {quickAmounts.map((item) => {
          const IconComponent = item.icon
          return (
            <button
              key={item.amount}
              onClick={() => onAddWater(item.amount)}
              className="flex flex-col items-center justify-center p-3 lg:p-4 bg-gray-50 hover:bg-brand-mint hover:text-white rounded-xl transition-all duration-200 group border border-gray-100 hover:border-brand-mint"
            >
              <IconComponent className="w-6 h-6 lg:w-8 lg:h-8 mb-1 lg:mb-2 text-gray-600 group-hover:text-white group-hover:scale-110 transition-all duration-200" />
              <span className="font-medium text-xs lg:text-sm text-gray-900 group-hover:text-white">{item.label}</span>
              <span className="text-xs text-gray-500 group-hover:text-white opacity-75">{item.amount}ml</span>
            </button>
          )
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <CustomAmountInput onAddWater={onAddWater} />
      </div>
    </div>
  )
}

const CustomAmountInput = ({ onAddWater }) => {
  const [customAmount, setCustomAmount] = React.useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const amount = parseInt(customAmount)
    if (amount > 0 && amount <= 2000) {
      onAddWater(amount)
      setCustomAmount('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex space-x-2">
      <input
        type="number"
        value={customAmount}
        onChange={(e) => setCustomAmount(e.target.value)}
        placeholder="Jumlah custom (ml)"
        className="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-mint focus:border-transparent"
        min="1"
        max="2000"
      />
      <button
        type="submit"
        disabled={!customAmount || parseInt(customAmount) <= 0}
        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Tambah
      </button>
    </form>
  )
}

export default WaterTracker