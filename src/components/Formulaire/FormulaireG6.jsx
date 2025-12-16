import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaCommentDots, FaCheckCircle, FaPaperPlane, FaExclamationTriangle, FaStar, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { createFormSubmission } from '../../api/formSubmissionsApi';

const ContactForm = () => {
  const [formValid, setFormValid] = useState({
    nom: false,
    email: false,
    message: false,
    priorité: true,
    send: false,
    sended: false,
    sending: false
  });

  const errorMessage = {
    nom: "Le nom doit contenir au moins 3 caractères",
    email: "Merci d'entrer un email valide",
    message: "Le message doit contenir au moins 10 caractères"
  };

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    message: "",
    priorité: "moyenne",
  });

  const [touched, setTouched] = useState({
    nom: false,
    email: false,
    message: false
  });

  const verificationFormulaire = () => {
    const newValidState = {
      nom: formData.nom.length > 3,
      email: formData.email.includes('@') && formData.email.includes('.'),
      message: formData.message.length > 10,
      priorité: true,
    };

    const allValid = newValidState.nom && newValidState.email && newValidState.message;

    setFormValid({
      ...formValid,
      ...newValidState,
      send: allValid
    });

    return allValid;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
    if (touched[e.target.name]) {
      setTimeout(() => verificationFormulaire(), 100);
    }
  };

  const handleBlur = (fieldName) => {
    setTouched({ ...touched, [fieldName]: true });
    verificationFormulaire();
  };

const handleSubmit = async () => {
 

    setFormValid({ ...formValid, sending: true });

    try {
       await createFormSubmission({
    ...formData,
    createdAt: new Date().toISOString(),
    status: 'new' // new | in-progress | done
  });
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log("Formulaire soumis : ", formData);
      
      setFormValid({ ...formValid, sended: true, sending: false });
      
      setFormData({
        nom: "",
        email: "",
        message: "",
        priorité: "moyenne",
      });
      
      setTouched({
        nom: false,
        email: false,
        message: false
      });

      setTimeout(() => {
        setFormValid({
          nom: false,
          email: false,
          message: false,
          priorité: true,
          send: false,
          sended: false,
          sending: false
        });
      }, 5000);

    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      setFormValid({ ...formValid, sending: false });
    }
  };

  return (
    <section className="min-h-screen bg-white">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 py-24">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg mb-6">
            <FaStar className="text-yellow-300" />
            Prenons Contact
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-4">
            Contactez-<span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">moi</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Une question, un projet ? Envoyez-moi un message et je vous répondrai rapidement
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Success Message */}
          {formValid.sended && (
            <div className="mb-12 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 p-8 rounded-3xl shadow-xl animate-fade-in">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                  <FaCheckCircle className="text-3xl text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-green-800 mb-2">
                    Message envoyé avec succès !
                  </h3>
                  <p className="text-green-600 font-medium">
                    Je vous répondrai dans les plus brefs délais.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl shadow-xl p-8 border-2 border-blue-100">
              <div className="mb-8">
                <h2 className="text-3xl font-black text-gray-900 mb-3">Envoyez un message</h2>
                <p className="text-gray-600">Remplissez le formulaire ci-dessous</p>
              </div>

              <div className="space-y-6">
                
                {/* Nom */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                    <FaUser className="text-blue-600" />
                    Nom et Prénom
                  </label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    onBlur={() => handleBlur('nom')}
                    className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-2 font-medium ${
                      touched.nom
                        ? formValid.nom
                          ? 'border-green-500 focus:ring-green-200 bg-green-50'
                          : 'border-red-500 focus:ring-red-200 bg-red-50'
                        : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200 bg-white'
                    }`}
                    placeholder="Entrez votre nom complet"
                  />
                  {touched.nom && !formValid.nom && (
                    <div className="flex items-center gap-2 mt-2 text-red-600 text-sm font-semibold">
                      <FaExclamationTriangle />
                      <span>{errorMessage.nom}</span>
                    </div>
                  )}
                  {touched.nom && formValid.nom && (
                    <div className="flex items-center gap-2 mt-2 text-green-600 text-sm font-semibold">
                      <FaCheckCircle />
                      <span>Nom valide ✓</span>
                    </div>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                    <FaEnvelope className="text-blue-600" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-2 font-medium ${
                      touched.email
                        ? formValid.email
                          ? 'border-green-500 focus:ring-green-200 bg-green-50'
                          : 'border-red-500 focus:ring-red-200 bg-red-50'
                        : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200 bg-white'
                    }`}
                    placeholder="votre.email@exemple.com"
                  />
                  {touched.email && !formValid.email && (
                    <div className="flex items-center gap-2 mt-2 text-red-600 text-sm font-semibold">
                      <FaExclamationTriangle />
                      <span>{errorMessage.email}</span>
                    </div>
                  )}
                  {touched.email && formValid.email && (
                    <div className="flex items-center gap-2 mt-2 text-green-600 text-sm font-semibold">
                      <FaCheckCircle />
                      <span>Email valide ✓</span>
                    </div>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                    <FaCommentDots className="text-blue-600" />
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    rows={6}
                    className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-2 resize-none font-medium ${
                      touched.message
                        ? formValid.message
                          ? 'border-green-500 focus:ring-green-200 bg-green-50'
                          : 'border-red-500 focus:ring-red-200 bg-red-50'
                        : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200 bg-white'
                    }`}
                    placeholder="Écrivez votre message ici..."
                  />
                  {touched.message && !formValid.message && (
                    <div className="flex items-center gap-2 mt-2 text-red-600 text-sm font-semibold">
                      <FaExclamationTriangle />
                      <span>{errorMessage.message}</span>
                    </div>
                  )}
                  {touched.message && formValid.message && (
                    <div className="flex items-center gap-2 mt-2 text-green-600 text-sm font-semibold">
                      <FaCheckCircle />
                      <span>Message valide ✓</span>
                    </div>
                  )}
                </div>

                {/* Priorité */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Priorité du message
                  </label>
                  <select
                    name="priorité"
                    onChange={handleChange}
                    value={formData.priorité}
                    className="w-full px-5 py-4 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-300 cursor-pointer font-medium bg-white"
                  >
                    <option value="haute">🔴 Haute - Urgent</option>
                    <option value="moyenne">🟡 Moyenne - Normal</option>
                    <option value="basse">🟢 Basse - Non urgent</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={!formValid.send || formValid.sending}
                  className={`w-full py-5 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                    formValid.send && !formValid.sending
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {formValid.sending ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-gray-500 font-medium">
                  🔒 Vos données sont protégées et ne seront jamais partagées
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="mb-8">
                <h2 className="text-3xl font-black text-gray-900 mb-3">Informations de contact</h2>
                <p className="text-gray-600">N'hésitez pas à me contacter par les moyens suivants</p>
              </div>

              <div className="space-y-6">
                <div className="group bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all border-2 border-blue-100 hover:border-blue-300">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform shadow-lg">
                      <FaEnvelope />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                      <p className="text-gray-700 font-medium">eyafersi38@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all border-2 border-blue-100 hover:border-blue-300">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform shadow-lg">
                      <FaPhone />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Téléphone</h3>
                      <p className="text-gray-700 font-medium">+216 25 536 716</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all border-2 border-blue-100 hover:border-blue-300">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform shadow-lg">
                      <FaMapMarkerAlt />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Localisation</h3>
                      <p className="text-gray-700 font-medium">Tunisie</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8 rounded-3xl text-white shadow-xl">
                <h3 className="text-2xl font-black mb-3">Disponibilité</h3>
                <p className="text-blue-100 text-lg mb-4">
                  Je suis actuellement disponible pour de nouveaux projets et collaborations.
                </p>
                <div className="flex items-center gap-2 text-yellow-300 font-bold">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  Disponible immédiatement
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
      `}</style>
    </section>
  );
};

export default ContactForm;