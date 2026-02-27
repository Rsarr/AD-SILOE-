import React from 'react'

export default function SocialIcons({ className = '' }) {
  return (
    <div className={className}>
      <a
        href="https://www.facebook.com/ADTEMPLESILOEKEURMASSAR"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook - Église Siloé"
        className="text-white hover:text-blue-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M22 12.073C22 6.48 17.522 2 11.929 2 6.48 2 2 6.48 2 12.073 2 17.093 5.656 21.213 10.438 21.999v-7.02H7.898v-3.906h2.54V8.413c0-2.506 1.493-3.89 3.777-3.89 1.094 0 2.238.196 2.238.196v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 3.906h-2.33V22C18.344 21.213 22 17.093 22 12.073z"/>
        </svg>
      </a>

      <a
        href="https://www.instagram.com/egliseadsiloekeurmassar/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram - Église Siloé"
        className="text-white hover:text-pink-300 ml-3"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 4a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.5a1 1 0 100 2 1 1 0 000-2z"/>
        </svg>
      </a>

      <a
        href="https://www.tiktok.com/search?q=ad%20siloe%20keur%20massar&t=1764943006002"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok - Église Siloé"
        title="TikTok - Église Siloé"
        className="text-white hover:text-gray-300 ml-3"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M9 3v10.5A4.5 4.5 0 1013.5 19V8h3V5h-3V3H9z"/>
        </svg>
      </a>
    </div>
  )
}
