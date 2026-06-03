import React from 'react'

function Card({ children, className = '', title, icon, footer }) {
  return (
    <div className={`card ${className}`}>
      {title && (
        <div className="flex items-center space-x-2 mb-4 border-b pb-4">
          {icon && <span className="text-secondary">{icon}</span>}
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
      )}
      <div>
        {children}
      </div>
      {footer && (
        <div className="mt-4 pt-4 border-t">
          {footer}
        </div>
      )}
    </div>
  )
}

export default Card
