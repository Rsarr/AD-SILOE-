import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import NavLinks from './NavLinks'
import SocialIcons from './SocialIcons'
import MobileMenu from './MobileMenu'

const LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#services', label: 'Services' },
  { href: '#dons', label: 'Dons' },
  { href: '#sermon', label: 'Sermons' },
  { href: '#equipe', label: 'Équipe' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="site-nav fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nav-inner flex justify-between items-center h-20">
          <Logo />

          <div className="hidden md:flex flex-1 justify-center">
            <NavLinks />
          </div>

          <div className="hidden md:flex items-center">
            <SocialIcons />
          </div>

          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="nav-toggle inline-flex items-center justify-center p-2 rounded-md text-gray-100 focus:outline-none transition duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <MobileMenu isOpen={isOpen} links={LINKS} onClose={closeMenu} />
    </nav>
  )
}
