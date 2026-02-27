import logoSiloe from '../assets/logo-siloe.jpg'

export default function Logo({ className = '' }) {
  return (
    <div className={`flex-shrink-0 flex items-center gap-3 ${className}`}>
      <div className="h-16 w-16 rounded-full overflow-hidden bg-white shadow-lg flex items-center justify-center">
        <img src={logoSiloe} alt="Logo Église Assemblées de Dieu Siloé" className="h-14 w-14 object-cover" />
      </div>
      <div className="text-white font-bold text-xl hidden sm:block">
        EGLISE ASSEMBLEES DE DIEU SILOE DE KEUR MASSAR<br/>
        <span className="text-sm font-normal">Keur Massar</span>
      </div>
    </div>
  )
}
