import React from 'react'

const ResponsiveLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile-first approach with responsive breakpoints */}
      <div className="w-full">
        {children}
      </div>
    </div>
  )
}

// Responsive container component
export const ResponsiveContainer = ({ children, className = "" }) => {
  return (
    <div className={`
      w-full 
      max-w-sm mx-auto px-4 
      sm:max-w-md sm:px-6 
      md:max-w-2xl md:px-8 
      lg:max-w-7xl lg:px-6 
      xl:max-w-7xl xl:px-8 
      ${className}
    `}>
      {children}
    </div>
  )
}

// Responsive grid component
export const ResponsiveGrid = ({ children, className = "" }) => {
  return (
    <div className={`
      grid 
      grid-cols-1 gap-4
      sm:gap-5
      md:grid-cols-2 md:gap-6
      lg:grid-cols-3 lg:gap-6
      xl:grid-cols-4 xl:gap-8
      ${className}
    `}>
      {children}
    </div>
  )
}

// Responsive card component
export const ResponsiveCard = ({ children, className = "" }) => {
  return (
    <div className={`
      bg-white rounded-lg shadow-sm border border-gray-100
      p-4 sm:p-5 lg:p-6
      transition-all duration-200
      hover:shadow-md hover:border-gray-200
      ${className}
    `}>
      {children}
    </div>
  )
}

export default ResponsiveLayout