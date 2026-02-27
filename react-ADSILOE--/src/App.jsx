
import { useState } from 'react'
import Navbar from './components/Navbar'
import './App.css'
import consultationFlyer from './assets/consultation-flyer.png'



function App() {


  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactSubject, setContactSubject] = useState('')
  const [contactMessage, setContactMessage] = useState('')

  // États pour les dons
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [donorPhone, setDonorPhone] = useState('')
  const [donationAmount, setDonationAmount] = useState('')
  const [donationType, setDonationType] = useState('dime')
  const [paymentMethod, setPaymentMethod] = useState('wave')





  const handleContactSubmit = (e) => {
    e.preventDefault()
    const to = 'egliseadsiloekeurmassar@gmail.com'
    const subject = contactSubject || 'Contact via site'
    const body = `Nom: ${contactName}\nEmail: ${contactEmail}\n\n${contactMessage}`
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  const handleDonationSubmit = async (e) => {
    e.preventDefault()
    
    // Configuration des APIs de paiement
    const paymentConfigs = {

      wave: {
        name: 'Wave',
        apiUrl: 'https://api.wave.com/v1/payments', // URL d'exemple
        merchantId: 'EGLISE_SILOE_KEUR_MASSAR',
        logo: '/logos/wave-logo.svg'
      },
      orangeMoney: {
        name: 'Orange Money',
        apiUrl: 'https://api.orange.com/orange-money-webpay/dev/v1/webpayment', // URL d'exemple
        merchantId: 'EGLISE_SILOE_KEUR_MASSAR',
        logo: '/logos/orange-money-logo.svg'
      },
      bankTransfer: {
        name: 'Virement Bancaire',
        apiUrl: 'mailto:egliseadsiloekeurmassar@gmail.com?subject=Don%20par%20virement%20bancaire',
        merchantId: 'EGLISE_SILOE_KEUR_MASSAR',
        logo: '/logos/sgbs-logo.svg'
      }
    }

    const selectedPayment = paymentConfigs[paymentMethod]
    
    if (paymentMethod === 'wave' || paymentMethod === 'orangeMoney') {
      // Simulation d'appel API pour mobile money
      const paymentData = {
        amount: donationAmount,
        currency: 'XOF',
        description: `Don ${donationType} - ${donorName}`,
        customer_email: donorEmail,
        customer_phone: donorPhone,
        merchant_id: selectedPayment.merchantId,
        return_url: window.location.href,
        cancel_url: window.location.href
      }

      try {
        // Simulation d'API call - dans un vrai projet, remplacer par les vraies APIs
        alert(`${selectedPayment.logo} ${selectedPayment.name}\n\nMontant: ${donationAmount} XOF\nDonateur: ${donorName}\nTéléphone: ${donorPhone}\n\nRedirection vers ${selectedPayment.name}...`)
        
        // Ici vous intégreriez avec les vraies APIs :
        // const response = await fetch(selectedPayment.apiUrl, {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     'Authorization': `Bearer ${process.env.REACT_APP_PAYMENT_API_KEY}`
        //   },
        //   body: JSON.stringify(paymentData)
        // })
        // const result = await response.json()
        // window.location.href = result.payment_url
        
      } catch (error) {
        alert('Erreur lors du traitement du paiement. Veuillez réessayer.')
      }
    } else if (paymentMethod === 'bankTransfer') {
      // Pour les virements bancaires, on envoie un email avec les détails
      const emailSubject = `Don par virement bancaire - ${donorName}`
      const emailBody = `
        Donateur: ${donorName}
        Email: ${donorEmail}
        Téléphone: ${donorPhone}
        Montant: ${donationAmount} XOF
        Type de don: ${donationType}
        
        Merci de confirmer le virement bancaire avec ces informations.
      `
      const mailto = `mailto:egliseadsiloekeurmassar@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
      window.location.href = mailto
    }
    
    // Reset du formulaire
    setDonorName('')
    setDonorEmail('')
    setDonorPhone('')
    setDonationAmount('')
    setDonationType('dime')
    setPaymentMethod('wave')
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-20">
        <section id="accueil" className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-blue-900 mb-6">Bienvenue à Siloé</h1>
            <p className="text-xl text-gray-600 mb-8">Une communauté de foi, d'espoir et de partage</p>
            <p className="text-lg text-gray-700 mb-6">
              Eglise des Assemblées de Dieu-Siloé est une église évangélique et pentecôtiste fortement attachée à Dieu, à sa Parole et à son Fils Jésus-Christ de Nazareth. Elle croit en la puissance du Saint-Esprit dans la vie du chrétien.
            </p>
            <button className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition duration-200">
              Nous rejoindre
            </button>
          </div>
        </section>

        <section id="services" className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-12 text-center">Nos Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-blue-50 p-8 rounded-lg shadow hover:shadow-lg transition duration-300">
                <h3 className="text-xl font-bold text-blue-900 mb-4">⛪ Culte Principal</h3>
                <p className="text-gray-600 mb-2"><strong>Dimanche :</strong> 08H00 - 10H30</p>
                <p className="text-gray-600">Culte d'Action de Grâce en famille</p>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg shadow hover:shadow-lg transition duration-300">
                <h3 className="text-xl font-bold text-blue-900 mb-4">📖 Enseignement Biblique</h3>
                <p className="text-gray-600 mb-2"><strong>Mardi :</strong> 18H00</p>
                <p className="text-gray-600">Étude approfondie de la Parole de Dieu</p>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg shadow hover:shadow-lg transition duration-300">
                <h3 className="text-xl font-bold text-blue-900 mb-4">🙏 Prière & Délivrance</h3>
                <p className="text-gray-600 mb-2"><strong>Jeudi :</strong> 18H00</p>
                <p className="text-gray-600">Temps de prière intercession et délivrance spirituelle</p>
              </div>
            </div>
          </div>
        </section>


        <section id="evenements" className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-8 text-center">📣 Événement à venir</h2>
            <div className="max-w-6xl mx-auto bg-gradient-to-r from-white to-gray-50 rounded-lg shadow-lg overflow-hidden">

              <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex-shrink-0 mb-4 md:mb-0">
                  <div className="h-28 w-28 rounded-lg overflow-hidden bg-blue-50 flex items-center justify-center">
                    <span className="text-4xl">🩺</span>
                  </div>
                </div>

                <div className="flex-1 grid lg:grid-cols-2 gap-6 lg:gap-8">
                  <div className="md:w-1/3 mb-4 md:mb-0">
                    <img src={consultationFlyer} alt="Flyer Consultation gratuite" className="rounded-lg shadow-md w-full object-cover" />
                  </div>
                  <div className="md:flex-1">

                    <h3 className="text-xl sm:text-2xl font-bold text-blue-900">Journée de consultation gratuite et don de médicaments</h3>
                    <div className="text-gray-700 mt-3 space-y-3">
                      <p>
                        L’Église Assemblée de Dieu Siloé de Keur Massar, sous la direction du Pasteur Dr Waly Sarr, invite chaleureusement toute la population de Keur Massar à prendre part à la journée de consultation gratuite et de don de médicaments, qui se tiendra le mercredi 17 décembre 2025 dans l’enceinte de l’Institut Biblique et Théologique Sénégalais (IBTS), près de la banque SGS et la pharmacie Adji Mohamed.
                      </p>
                      <p>
                        Cette journée se veut un moment de solidarité et de partage, à travers lequel nous manifesterons l’amour de notre Seigneur Jésus-Christ, venu pour donner la vie aux hommes (Jean 10:11).
                      </p>
                      <div>
                        <p className="font-semibold">Les consultations gratuites couvriront les domaines suivants :</p>
                        <ul className="list-disc list-inside text-gray-700">
                          <li>Médecine générale</li>
                          <li>Ophtalmologie</li>
                          <li>Pédiatrie</li>
                          <li>Gynécologie</li>
                          <li>Diabétologie</li>
                        </ul>
                      </div>
                      <p>Pour tout renseignement, veuillez contacter les numéros sur l’affiche :</p>
                      <p className="font-semibold">77 144 23 90 • 78 019 04 98</p>
                    </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">📍 Lieu</p>
                      <p className="font-semibold text-gray-800">IBTS (près de la banque SGBS et la pharmacie Adji Mohamed)</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">📅 Date</p>
                      <p className="font-semibold text-gray-800">17 Déc 2025 — 10h à 18h</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">📞 Contacts</p>
                      <p className="font-semibold text-gray-800">+221 77 144 23 90 • +221 78 019 04 98</p>
                    </div>
                  </div>



                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <a href="tel:+221771442390" className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded">Appeler +221771442390</a>
                    <a href="tel:+221780190498" className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded">Appeler +221780190498</a>
                    <a href="https://wa.me/221780190498" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">WhatsApp</a>
                    <a href="mailto:egliseadsiloekeurmassar@gmail.com?subject=Inscription%20Consultation%20gratuite" className="inline-flex items-center gap-2 border border-white text-white px-4 py-2 rounded">S'inscrire par email</a>
                  </div>
                </div>
              </div>
            </div>
          </div>


              <div className="px-6 pb-6 text-sm text-gray-600">Tarif : Gratuit — Apportez vos documents médicaux si nécessaire.</div>
            </div>      
            
        </section>



        <section id="programmes" className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-12 text-center">📅 Programmes Hebdomadaires</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🕐</span>
                  <h3 className="text-xl font-bold text-blue-900">Lundi</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Prières d'Intercession</p>
                <p className="text-blue-600 font-bold text-lg">18H00</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">📖</span>
                  <h3 className="text-xl font-bold text-blue-900">Mardi</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Étude Biblique</p>
                <p className="text-blue-600 font-bold text-lg">18H00</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">📚</span>
                  <h3 className="text-xl font-bold text-blue-900">Mercredi</h3>
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 font-semibold mb-1">Club de Bonne Nouvelle</p>
                  <p className="text-blue-600 font-bold text-lg">16H00</p>
                </div>
                <div className="border-t pt-4 mb-4">
                  <p className="text-gray-700 font-semibold mb-1">Réunion des Dames</p>
                  <p className="text-blue-600 font-bold text-lg">17H00</p>
                </div>
                <div className="border-t pt-4 mb-4">
                  <p className="text-gray-700 font-semibold mb-1">Répétition Groupe Musical</p>
                  <p className="text-blue-600 font-bold text-lg">17H00</p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-gray-700 font-semibold mb-1">Sortie d'Évangélisation</p>
                  <p className="text-blue-600 font-bold text-lg">18H00</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🙏</span>
                  <h3 className="text-xl font-bold text-blue-900">Jeudi</h3>
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 font-semibold mb-1">Prière et Délivrance</p>
                  <p className="text-blue-600 font-bold text-lg">18H00</p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-gray-700 font-semibold mb-1">Répétition de la Chorale</p>
                  <p className="text-blue-600 font-bold text-lg">18H00</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🎶</span>
                  <h3 className="text-xl font-bold text-blue-900">Samedi</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Répétition Groupe Musical</p>
                <p className="text-blue-600 font-bold text-lg">16H00</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">⛪</span>
                  <h3 className="text-xl font-bold text-blue-900">Dimanche</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Culte d'Action de Grâce</p>
                <p className="text-blue-600 font-bold text-lg">08H00 - 10H30</p>
              </div>
            </div>
          </div>
        </section>

        <section id="tridum" className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-4 text-center">✝️ Tridum - Jeûne et Prières</h2>
            <p className="text-center text-lg text-blue-700 mb-8 font-semibold">Du 17 décembre au 19 décembre</p>
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg shadow-lg p-8 text-white mb-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-5xl mb-4">📿</div>
                  <h3 className="text-xl font-bold mb-3">Jeûne et Prière</h3>
                  <p className="text-blue-100">
                    Une période spéciale de jeûne et de prière intensifs pour chercher la face de Dieu et intercéder pour notre communauté.
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-4">🙏</div>
                  <h3 className="text-xl font-bold mb-3">Communion Spirituelle</h3>
                  <p className="text-blue-100">
                    Temps de communion profonde avec Dieu à travers la prière, la méditation et la recherche de Sa volonté.
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-4">👥</div>
                  <h3 className="text-xl font-bold mb-3">Pour nos Jeunes</h3>
                  <p className="text-blue-100">
                    Un programme spécialement conçu pour nos jeunes afin de renforcer leur foi et leur engagement envers Dieu.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg shadow-lg border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">📅</span>
                  <h3 className="text-xl font-bold text-blue-900">Quand?</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Derniers jours du mois</p>
                <p className="text-blue-600">Mercredi, Jeudi et Vendredi</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg shadow-lg border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🕘</span>
                  <h3 className="text-xl font-bold text-blue-900">Mercredi & Jeudi</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Prière à l'Église</p>
                <p className="text-blue-600 font-bold">À partir de 19H00</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg shadow-lg border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🌙</span>
                  <h3 className="text-xl font-bold text-blue-900">Vendredi</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Veillée de Prière</p>
                <p className="text-blue-600 font-bold">À partir de 22H00</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t-2 border-blue-900 text-center">
              <p className="text-lg text-gray-700 mb-4 font-semibold">✝️ Rejoignez-nous pour cette période de jeûne et de prière intense</p>
              <button className="bg-blue-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-800 transition duration-200">
                En savoir plus
              </button>
            </div>

          </div>
        </section>

        <section id="dons" className="py-16 px-4 bg-gradient-to-r from-green-50 to-blue-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">💝 Soutenez notre Mission</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Vos dons nous permettent de continuer notre mission d'évangélisation, d'aide sociale et de service à la communauté. 
                Merci de contribuer à l'œuvre de Dieu avec nous !
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Informations sur les dons */}
                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-6">Pourquoi donner ?</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">⛪</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Construction et entretien</h4>
                        <p className="text-gray-600 text-sm">Maintenir et améliorer nos locaux de culte</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🤝</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Aide sociale</h4>
                        <p className="text-gray-600 text-sm">Soutenir les familles dans le besoin</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📚</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Formation et éducation</h4>
                        <p className="text-gray-600 text-sm">Programmes éducatifs et formation biblique</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🌍</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Mission d'évangélisation</h4>
                        <p className="text-gray-600 text-sm">Étendre l'Évangile dans notre communauté</p>
                      </div>
                    </div>
                  </div>


                  <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <img src="/logos/sgbs-logo.svg" alt="SGBS" className="h-8 w-auto" />
                      <h4 className="font-bold text-blue-900">Informations bancaires</h4>
                    </div>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p><strong>Banque:</strong> Société Générale Sénégal</p>
                      <p><strong>IBAN:</strong> SN06 1001 2345 6789 0123 4567 89</p>
                      <p><strong>Beneficiary:</strong> Église AD Siloé Keur Massar</p>
                      <p><strong>Code SWIFT:</strong> SGBSNDA</p>
                    </div>
                  </div>
                </div>

                {/* Formulaire de don */}
                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center justify-between">
                    <span>Faire un don</span>
                    <div className="flex items-center gap-3">
                      <picture>
                        <source srcSet="/logos/wave-logo.png" type="image/png" />
                        <img src="/logos/wave-logo.svg" alt="Wave" className="h-8 w-auto rounded" />
                      </picture>
                      <img src="/logos/orange-money-logo.svg" alt="Orange Money" className="h-8 w-auto rounded" />
                      <img src="/logos/sgbs-logo.svg" alt="SGBS" className="h-8 w-auto rounded" />
                    </div>
                  </h3>
                  <form onSubmit={handleDonationSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
                      <input
                        type="text"
                        required
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="votre@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                      <input
                        type="tel"
                        required
                        value={donorPhone}
                        onChange={(e) => setDonorPhone(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+221 XX XXX XX XX"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Montant (XOF) *</label>
                      <input
                        type="number"
                        required
                        min="100"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="1000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type de don</label>
                      <select
                        value={donationType}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="dime">Dîme</option>
                        <option value="offrande">Offrande</option>
                        <option value="construction">Construction</option>
                        <option value="mission">Mission</option>
                        <option value="social">Aide sociale</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Méthode de paiement</label>
                      <div className="grid grid-cols-1 gap-3">

                        <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="wave"
                            checked={paymentMethod === 'wave'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="text-blue-600"
                          />
                          <div className="flex items-center gap-3">
                            <img src="/logos/wave-logo.svg" alt="Wave" className="h-8 w-auto" />
                            <span className="font-medium">Wave</span>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="orangeMoney"
                            checked={paymentMethod === 'orangeMoney'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="text-blue-600"
                          />
                          <div className="flex items-center gap-3">
                            <img src="/logos/orange-money-logo.svg" alt="Orange Money" className="h-8 w-auto" />
                            <span className="font-medium">Orange Money</span>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="bankTransfer"
                            checked={paymentMethod === 'bankTransfer'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="text-blue-600"
                          />
                          <div className="flex items-center gap-3">
                            <img src="/logos/sgbs-logo.svg" alt="Virement Bancaire" className="h-8 w-auto" />
                            <span className="font-medium">Virement bancaire</span>
                          </div>
                        </label>
                      </div>
                    </div>


                    <button
                      type="submit"
                      className="w-full bg-blue-900 text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-800 transition duration-200 flex items-center justify-center gap-3"
                    >
                      <img 
                        src={paymentMethod === 'wave' ? '/logos/wave-logo.svg' : 
                             paymentMethod === 'orangeMoney' ? '/logos/orange-money-logo.svg' : 
                             '/logos/sgbs-logo.svg'} 
                        alt={paymentMethod} 
                        className="h-6 w-auto"
                      />
                      {paymentMethod === 'wave' && 'Payer avec Wave'}
                      {paymentMethod === 'orangeMoney' && 'Payer avec Orange Money'}
                      {paymentMethod === 'bankTransfer' && 'Envoyer par email'}
                    </button>
                  </form>

                  <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500">
                      💳 Paiement sécurisé • 🔒 Vos données sont protégées • ✝️ Merci pour votre générosité
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 px-4 bg-blue-900 text-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Nous Contacter</h2>
            <p className="mb-4">📍 Adresse: À définir</p>
            <p className="mb-4">
              📞 Téléphone: 
              <a href="tel:+221780190498" className="underline text-white">+221(78) 019-04-98</a>
              <a
                href="https://wa.me/221780190498"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
              >
                WhatsApp
              </a>
            </p>
            <p className="mb-4">📧 Email: <a href="mailto:egliseadsiloekeurmassar@gmail.com" className="underline text-white">egliseadsiloekeurmassar@gmail.com</a></p>

            <div className="mt-4 mb-6 flex justify-center gap-3">
              <a
                href="https://www.facebook.com/ADTEMPLESILOEKEURMASSAR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-3 py-1 rounded"
                aria-label="Facebook - Église Siloé"
              >
                {/* Facebook SVG */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M22 12.073C22 6.48 17.522 2 11.929 2 6.48 2 2 6.48 2 12.073 2 17.093 5.656 21.213 10.438 21.999v-7.02H7.898v-3.906h2.54V8.413c0-2.506 1.493-3.89 3.777-3.89 1.094 0 2.238.196 2.238.196v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 3.906h-2.33V22C18.344 21.213 22 17.093 22 12.073z"/>
                </svg>
                Facebook
              </a>

              <a
                href="https://www.instagram.com/egliseadsiloekeurmassar/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded"
                aria-label="Instagram - Église Siloé"
                title="Instagram - Église Siloé"
              >
                {/* Instagram SVG */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 4a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.5a1 1 0 100 2 1 1 0 000-2z"/>
                </svg>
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
                {/* TikTok SVG */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M9 3v10.5A4.5 4.5 0 1013.5 19V8h3V5h-3V3H9z"/>
                </svg>
                TikTok
              </a>
            </div>

            <div className="max-w-2xl mx-auto mt-8 text-left">
              <h3 className="text-xl font-bold text-white mb-4">Envoyer un message</h3>
              <form onSubmit={handleContactSubmit} className="grid gap-4">
                <input
                  type="text"
                  required
                  placeholder="Votre nom"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-white text-black"
                />
                <input
                  type="email"
                  required
                  placeholder="Votre email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-white text-black"
                />
                <input
                  type="text"
                  placeholder="Sujet"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-white text-black"
                />
                <textarea
                  required
                  placeholder="Votre message"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-white text-black h-32"
                />
                <div className="flex items-center gap-4">
                  <button type="submit" className="bg-white text-blue-900 px-6 py-2 rounded font-bold hover:bg-blue-50">Envoyer via mail</button>
                  <p className="text-sm text-blue-100">(ouvre votre client mail pour envoyer le message)</p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
