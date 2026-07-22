
import { useState } from 'react'
import Navbar from './components/Navbar'
import './App.css'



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
      <main className="site-shell min-h-screen pt-20">
        <section id="accueil" className="hero-section px-4">
          <div className="hero-inner max-w-7xl mx-auto">
            <div className="hero-copy">
              <p className="eyebrow">Église des Assemblées de Dieu · Keur Massar</p>
              <h1>Une maison pour <em>croire</em>, grandir et servir.</h1>
              <p className="hero-lead">Bienvenue à Siloé, une communauté vivante où la foi se partage avec simplicité, courage et joie.</p>
              <p className="hero-description">
              Eglise des Assemblées de Dieu-Siloé est une église évangélique et pentecôtiste fortement attachée à Dieu, à sa Parole et à son Fils Jésus-Christ de Nazareth. Elle croit en la puissance du Saint-Esprit dans la vie du chrétien.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">Découvrir nos rendez-vous <span>↗</span></a>
                <a className="button button-quiet" href="#contact">Nous contacter</a>
              </div>
            </div>
            <div className="hero-note" aria-label="Prochain culte">
              <p className="eyebrow">Ce dimanche</p>
              <strong>Le culte d'action de grâce</strong>
              <span>08H00 — 10H30</span>
              <div className="hero-note-line" />
              <small>Un temps pour se retrouver, écouter la Parole et rendre grâce ensemble.</small>
            </div>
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

        <section id="sermon" className="sermons-section py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="sermons-heading">
              <div>
                <p className="eyebrow">La Parole au cœur de nos vies</p>
                <h2 className="text-3xl font-bold text-blue-900">Sermons et enseignements</h2>
              </div>
              <p>Des thèmes bibliques pour fortifier la foi, encourager la famille et servir notre communauté avec l'espérance de l'Évangile.</p>
            </div>

            <div className="sermon-feature">
              <div className="sermon-feature-number">01</div>
              <div>
                <p className="sermon-label">Proposition de prédication</p>
                <h3>Une foi vivante dans les saisons difficiles</h3>
                <p>Comment rester ferme lorsque les circonstances changent ? À partir de la vie de Joseph, cet enseignement appelle à faire confiance à Dieu, à garder l'espérance et à devenir une bénédiction pour sa famille et son quartier.</p>
                <div className="sermon-meta"><span>Genèse 50:20</span><span>Foi · Persévérance · Espérance</span></div>
              </div>
            </div>

            <div className="sermon-grid">
              <article className="sermon-card">
                <span className="sermon-card-index">02</span>
                <p className="sermon-label">Vie chrétienne</p>
                <h3>Marcher avec le Saint-Esprit</h3>
                <p>Comprendre la présence et l'action du Saint-Esprit dans la prière, le témoignage et les décisions du quotidien.</p>
                <strong>Galates 5:25</strong>
              </article>
              <article className="sermon-card">
                <span className="sermon-card-index">03</span>
                <p className="sermon-label">Famille</p>
                <h3>Bâtir une maison solide</h3>
                <p>Redécouvrir la place de l'amour, du pardon et de la Parole de Dieu dans les familles et les générations.</p>
                <strong>Josué 24:15</strong>
              </article>
              <article className="sermon-card">
                <span className="sermon-card-index">04</span>
                <p className="sermon-label">Jeunesse</p>
                <h3>Une génération qui se lève</h3>
                <p>Encourager les jeunes à vivre leur foi avec courage, excellence et responsabilité dans la société sénégalaise.</p>
                <strong>1 Timothée 4:12</strong>
              </article>
              <article className="sermon-card">
                <span className="sermon-card-index">05</span>
                <p className="sermon-label">Mission</p>
                <h3>Servir notre prochain</h3>
                <p>Une foi qui se voit dans l'accueil, la solidarité et le service concret de notre communauté de Keur Massar.</p>
                <strong>Matthieu 5:16</strong>
              </article>
            </div>

            <div className="doctrine-block">
              <div className="doctrine-heading">
                <p className="sermon-label">Notre base d'enseignement</p>
                <h3>Les fondements de la doctrine</h3>
                <p>Ces vérités bibliques orientent nos prédications, notre vie de prière et notre manière de servir au Sénégal.</p>
              </div>
              <div className="doctrine-grid">
                <article><span>01</span><h4>La Bible</h4><p>La Parole de Dieu est inspirée, digne de confiance et notre référence pour croire et vivre.</p><small>2 Timothée 3:16-17</small></article>
                <article><span>02</span><h4>Le Dieu vivant</h4><p>Un seul Dieu, révélé comme Père, Fils et Saint-Esprit : saint, juste et rempli d'amour.</p><small>Deutéronome 6:4 · Matthieu 28:19</small></article>
                <article><span>03</span><h4>Jésus-Christ</h4><p>Jésus-Christ est le Fils de Dieu, mort et ressuscité pour offrir le salut à toute personne.</p><small>Jean 1:1-14 · 1 Corinthiens 15:3-4</small></article>
                <article><span>04</span><h4>Le salut</h4><p>Le pardon et la nouvelle naissance sont reçus par la grâce, au moyen de la foi en Jésus-Christ.</p><small>Jean 3:16 · Éphésiens 2:8-9</small></article>
                <article><span>05</span><h4>Le Saint-Esprit</h4><p>Le croyant est appelé à être rempli du Saint-Esprit et à vivre une foi qui porte du fruit.</p><small>Actes 1:8 · Éphésiens 5:18</small></article>
                <article><span>06</span><h4>Les dons spirituels</h4><p>Dieu équipe son Église par ses dons pour édifier la communauté et annoncer l'Évangile.</p><small>1 Corinthiens 12:4-11</small></article>
                <article><span>07</span><h4>La guérison</h4><p>Nous croyons en la compassion de Dieu et prions pour la guérison et la restauration des personnes.</p><small>Jacques 5:14-16 · Ésaïe 53:5</small></article>
                <article><span>08</span><h4>La mission et l'espérance</h4><p>L'Église annonce l'Évangile à tous et attend le retour de Jésus-Christ dans l'espérance.</p><small>Matthieu 28:19-20 · Tite 2:13</small></article>
              </div>
            </div>
          </div>
        </section>

        <section id="tridum" className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-4 text-center">✝️ Tridum - Jeûne et Prières</h2>
            <p className="text-center text-lg text-blue-700 mb-8 font-semibold">Chaque dernier mercredi, jeudi et vendredi du mois</p>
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
                    <p className="text-gray-700 font-semibold mb-2">Chaque dernier week-end du mois</p>
                    <p className="text-blue-600">Mercredi, jeudi et vendredi</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg shadow-lg border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🕘</span>
                  <h3 className="text-xl font-bold text-blue-900">Dernier mercredi & jeudi</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Prière à l'église</p>
                <p className="text-blue-600 font-bold">19H00 — 21H00</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg shadow-lg border-l-4 border-blue-900">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🌙</span>
                  <h3 className="text-xl font-bold text-blue-900">Dernier vendredi</h3>
                </div>
                <p className="text-gray-700 font-semibold mb-2">Veillée de Prière</p>
                <p className="text-blue-600 font-bold">22H00 — 06H00</p>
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

        <section id="dons" className="donation-section py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="donation-intro text-center mb-12">
              <p className="eyebrow">Votre générosité fait la différence</p>
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Soutenez notre mission</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Vos dons nous permettent de continuer notre mission d'évangélisation, d'aide sociale et de service à la communauté. 
                Merci de contribuer à l'œuvre de Dieu avec nous !
              </p>
            </div>

            <div className="donation-panel max-w-5xl mx-auto bg-white rounded-lg shadow-xl p-8">
              <div className="donation-content grid md:grid-cols-2 gap-8">
                {/* Informations sur les dons */}
                <div className="giving-reasons">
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


                  <div className="banking-box mt-8 p-4 rounded-lg">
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
                <div className="donation-form">
                  <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center justify-between gap-4">
                    <span>Faire un don</span>
                    <div className="payment-brands" aria-label="Moyens de paiement disponibles">
                      <img src="/logos/wave-logo.svg" alt="Wave" />
                      <img src="/logos/orange-money-logo.svg" alt="Orange Money" />
                      <img src="/logos/sgbs-logo.svg" alt="SGBS" />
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
                      <div className="payment-options grid grid-cols-1 gap-3">

                        <label className={`payment-option flex items-center gap-3 p-3 border rounded-lg cursor-pointer ${paymentMethod === 'wave' ? 'is-selected' : ''}`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="wave"
                            checked={paymentMethod === 'wave'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="payment-radio"
                          />
                          <div className="payment-option-content flex items-center gap-3">
                            <span className="payment-icon payment-icon-wave"><img src="/logos/wave-logo.svg" alt="" /></span>
                            <span className="font-medium">Wave</span>
                          </div>
                        </label>

                        <label className={`payment-option flex items-center gap-3 p-3 border rounded-lg cursor-pointer ${paymentMethod === 'orangeMoney' ? 'is-selected' : ''}`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="orangeMoney"
                            checked={paymentMethod === 'orangeMoney'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="payment-radio"
                          />
                          <div className="payment-option-content flex items-center gap-3">
                            <span className="payment-icon payment-icon-orange"><img src="/logos/orange-money-logo.svg" alt="" /></span>
                            <span className="font-medium">Orange Money</span>
                          </div>
                        </label>

                        <label className={`payment-option flex items-center gap-3 p-3 border rounded-lg cursor-pointer ${paymentMethod === 'bankTransfer' ? 'is-selected' : ''}`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="bankTransfer"
                            checked={paymentMethod === 'bankTransfer'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="payment-radio"
                          />
                          <div className="payment-option-content flex items-center gap-3">
                            <span className="payment-icon payment-icon-bank"><img src="/logos/sgbs-logo.svg" alt="" /></span>
                            <span className="font-medium">Virement bancaire</span>
                          </div>
                        </label>
                      </div>
                    </div>


                    <button
                      type="submit"
                      className="donate-submit w-full text-white py-3 px-6 rounded-lg font-bold transition duration-200 flex items-center justify-center gap-3"
                    >
                      <img 
                        src={paymentMethod === 'wave' ? '/logos/wave-logo.svg' : 
                             paymentMethod === 'orangeMoney' ? '/logos/orange-money-logo.svg' : 
                             '/logos/sgbs-logo.svg'} 
                        alt={paymentMethod} 
                        className="submit-payment-logo"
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

        <section id="contact" className="contact-footer">
          <div className="contact-footer-inner max-w-7xl mx-auto">
            <div className="contact-details">
              <p className="eyebrow">Restons en contact</p>
              <h2>Une question ?<br /><em>Écrivons-nous.</em></h2>
              <p className="contact-intro">La porte de Siloé est ouverte. Pour une prière, une information ou simplement pour échanger, notre équipe vous répond avec joie.</p>

              <div className="contact-list">
                <a href="tel:+221780190498" className="contact-item">
                  <span className="contact-item-icon" aria-hidden="true">✆</span>
                  <span><small>Téléphone</small><strong>+221 78 019 04 98</strong></span>
                </a>
                <a href="mailto:egliseadsiloekeurmassar@gmail.com" className="contact-item">
                  <span className="contact-item-icon" aria-hidden="true">@</span>
                  <span><small>Email</small><strong>egliseadsiloekeurmassar@gmail.com</strong></span>
                </a>
                <div className="contact-item">
                  <span className="contact-item-icon" aria-hidden="true">⌖</span>
                  <span><small>Lieu de culte</small><strong>Keur Massar, Sénégal</strong></span>
                </div>
              </div>

              <a href="https://wa.me/221780190498" target="_blank" rel="noopener noreferrer" className="whatsapp-link">Nous écrire sur WhatsApp <span>↗</span></a>

              <div className="contact-socials">
                <span>Suivez la communauté</span>
                <a href="https://www.facebook.com/ADTEMPLESILOEKEURMASSAR" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
                <a href="https://www.instagram.com/egliseadsiloekeurmassar/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
                <a href="https://www.tiktok.com/search?q=ad%20siloe%20keur%20massar" target="_blank" rel="noopener noreferrer" aria-label="TikTok">♪</a>
              </div>
            </div>

            <div className="contact-form-card">
              <div className="contact-form-heading">
                <p className="eyebrow">Votre message</p>
                <h3>Parlons ensemble</h3>
              </div>
              <form onSubmit={handleContactSubmit} className="contact-form">
                <div className="contact-form-grid">
                  <input type="text" required placeholder="Votre nom" value={contactName} onChange={(e) => setContactName(e.target.value)} />
                  <input type="email" required placeholder="Votre email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
                </div>
                <input type="text" placeholder="Sujet de votre message" value={contactSubject} onChange={(e) => setContactSubject(e.target.value)} />
                <textarea required placeholder="Écrivez votre message ici..." value={contactMessage} onChange={(e) => setContactMessage(e.target.value)} />
                <button type="submit" className="contact-submit">Envoyer le message <span>↗</span></button>
                <p className="contact-form-note">Votre application email s'ouvrira pour envoyer le message.</p>
              </form>
            </div>
          </div>
          <div className="contact-footer-bottom max-w-7xl mx-auto">
            <span>© {new Date().getFullYear()} Église AD Siloé Keur Massar</span>
            <span>Une communauté de foi, d'espoir et de partage</span>
          </div>
        </section>
      </main>

    </>
  )
}

export default App
