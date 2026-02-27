import React from 'react'

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#services', label: 'Services' },
  { href: '#evenements', label: 'Événements' },
  { href: '#dons', label: 'Dons' },
  { href: '#sermon', label: 'Sermons' },
  { href: '#equipe', label: 'Équipe' },
  { href: '#contact', label: 'Contact' }
]

export default function NavLinks({ className = '', itemClass = '' }) {
  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className="text-gray-100 hover:bg-blue-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition duration-200"
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}
