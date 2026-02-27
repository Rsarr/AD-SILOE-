import React from 'react'

export default function MobileMenu({ isOpen, links = [], onClose }) {
  if (!isOpen) return null

  return (
    <div className="md:hidden bg-blue-800">
      <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-gray-100 hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-200"
            onClick={onClose}
          >
            {l.label}
          </a>
        ))}
      </div>
      <div className="px-4 pb-4 border-t border-blue-700 flex items-center justify-center gap-4">
        <a
          href="https://www.facebook.com/ADTEMPLESILOEKEURMASSAR"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-3 py-1 rounded"
          aria-label="Facebook - Église Siloé"
        >
          Facebook
        </a>
        <a
          href="https://www.instagram.com/egliseadsiloekeurmassar/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded"
          aria-label="Instagram - Église Siloé"
        >
          Instagram
        </a>
        <a
          href="https://www.tiktok.com/search?q=ad%20siloe%20keur%20massar&t=1764943006002"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-black hover:bg-gray-900 text-white px-3 py-1 rounded"
          aria-label="TikTok - Église Siloé"
          title="TikTok - Église Siloé"
        >
          TikTok
        </a>
      </div>
    </div>
  )
}
