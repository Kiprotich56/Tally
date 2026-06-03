import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

function Sidebar({ items, className = '' }) {
  const location = useLocation()
  const [expandedItems, setExpandedItems] = React.useState({})

  const toggleExpand = (key) => {
    setExpandedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const isActive = (path) => location.pathname === path

  return (
    <aside className={`bg-primary text-white p-4 ${className}`}>
      <nav className="space-y-2">
        {items.map((item) => (
          <div key={item.key}>
            {item.submenu ? (
              <>
                <button
                  onClick={() => toggleExpand(item.key)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition ${
                    expandedItems[item.key] ? 'bg-gray-700' : 'hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`transition ${expandedItems[item.key] ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedItems[item.key] && (
                  <div className="ml-4 mt-2 space-y-1 border-l border-gray-600 pl-4">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.key}
                        to={subitem.path}
                        className={`block p-2 rounded transition ${
                          isActive(subitem.path)
                            ? 'bg-secondary text-primary'
                            : 'hover:bg-gray-700'
                        }`}
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                to={item.path}
                className={`flex items-center space-x-2 p-3 rounded-lg transition ${
                  isActive(item.path)
                    ? 'bg-secondary text-primary'
                    : 'hover:bg-gray-700'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
