import React from 'react';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaStar, FaCheckCircle } from 'react-icons/fa';

const Experience = () => {
  const user = {
    name: "Eya Fersi",
    title: "Full-Stack Developer",
    email: "eyafersi38@gmail.com",
    phone: "+216 25536716",
    location: "Tunisie",
    experience: "Plusieurs années",
    availability: "Disponible immédiatement",
    bio: "Développeuse passionnée, spécialisée en React, Laravel, Spring Boot, MySQL. Expérience dans la création d'applications web, mobiles, et plateformes modernes.",
    
    experiences: [
      {
        id: 1,
        period: "2025",
        role: "Développeur Backend – Consultation des Formations (PFA)",
        company: "Projet Académique",
        location: "Tunisie",
        type: "Stage Professionnel",
        description:
          "Développement backend d'une application de consultation et réservation de formations, avec gestion des rôles et authentification.",
        achievements: [
          "Création de l'API REST pour la gestion des formations et réservations",
          "Mise en place de l'authentification sécurisée",
          "Développement des fonctionnalités Admin",
          "Intégration MySQL / phpMyAdmin"
        ],
        technologies: ["Laravel", "MySQL", "API REST", "Authentification"],
        color: "from-red-500 to-orange-500"
      },
      {
        id: 2,
        period: "2024",
        role: "Développeur Backend – Plateforme de Randonnée",
        company: "Team Technology",
        location: "Tunisie",
        type: "Stage Saisonnier",
        description:
          "Développement backend d'un site de réservation et découverte de circuits de randonnée.",
        achievements: [
          "Gestion des catégories et circuits",
          "Mise en place de l'authentification sécurisée",
          "Intégration Laravel + Bootstrap",
          "JavaScript pour l'interactivité"
        ],
        technologies: ["Laravel", "Bootstrap", "JavaScript", "Authentification"],
        color: "from-green-500 to-emerald-500"
      },
      {
        id: 3,
        period: "2024 - 2025",
        role: "Développeur Frontend – Plateforme E-commerce",
        company: "Projet Académique",
        location: "Tunisie",
        type: "Projet Académique",
        description: "Développement frontend d'un site e-commerce interactif.",
        achievements: [
          "Création de l'interface utilisateur",
          "Mise en place du système panier",
          "Interactions JavaScript",
          "Responsive design complet"
        ],
        technologies: ["HTML", "CSS", "JavaScript"],
        color: "from-blue-500 to-cyan-500"
      },
      {
        id: 4,
        period: "2025 - 2026",
        role: "Développeur Full-Stack – Application Restaurant",
        company: "Projet Académique",
        location: "Tunisie",
        type: "Projet Académique",
        description:
          "Développement backend et frontend pour la gestion des commandes et menus.",
        achievements: [
          "API REST testée avec Postman",
          "CRUD complet",
          "Vues Thymeleaf",
          "Connexion MySQL via Spring Boot"
        ],
        technologies: ["Java", "Spring Boot", "MySQL", "Thymeleaf", "REST API"],
        color: "from-indigo-500 to-purple-500"
      },
      {
        id: 5,
        period: "2025 - 2026",
        role: "Développeur Full-Stack – E-commerce Cosmétique",
        company: "Projet Académique",
        location: "Tunisie",
        type: "Projet Académique",
        description:
          "Développement backend et intégration frontend pour la gestion des produits et utilisateurs.",
        achievements: [
          "Authentification avec ASP.NET Identity",
          "CRUD Produit & Utilisateurs",
          "Entity Framework + ADO.NET",
          "Bootstrap responsive"
        ],
        technologies: ["ASP.NET MVC", "Entity Framework", "ADO.NET", "Bootstrap", "Identity"],
        color: "from-pink-500 to-rose-500"
      },
      {
        id: 6,
        period: "2025 - 2026",
        role: "Développeur Flutter – Application MedAssist",
        company: "Projet Académique",
        location: "Tunisie",
        type: "Projet Mobile",
        description:
          "Conception et développement d'une application mobile de gestion médicale.",
        achievements: [
          "UI Flutter responsive",
          "Firebase Authentication",
          "Communication instantanée",
          "Gestion des rendez-vous et dossiers patients"
        ],
        technologies: ["Flutter", "Dart", "Firebase", "UI Responsive"],
        color: "from-sky-500 to-blue-500"
      }
    ]
  };

  return (
    <section className="min-h-screen bg-white">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 py-24">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg mb-6">
              <FaStar className="text-yellow-300" />
              Parcours Professionnel
            </div>
            <h1 className="text-5xl font-black text-gray-900 mb-4">
              Mon <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Expérience</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              {user.experience} d'expérience dans le développement web et mobile
            </p>
          </div>

          {/* User Info Card */}
          <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border-2 border-blue-100">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-3xl font-black text-gray-900 mb-2">{user.name}</h3>
                <p className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
                  {user.title}
                </p>
                <p className="text-gray-700 leading-relaxed">{user.bio}</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl">
                  <FaMapMarkerAlt className="text-blue-600 text-xl" />
                  <span className="font-semibold text-gray-800">{user.location}</span>
                </div>
                <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl">
                  <span className="text-blue-600 text-xl">📧</span>
                  <span className="font-semibold text-gray-800">{user.email}</span>
                </div>
                <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl">
                  <span className="text-blue-600 text-xl">📱</span>
                  <span className="font-semibold text-gray-800">{user.phone}</span>
                </div>
                <div className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
                  <FaBriefcase className="text-green-600 text-xl" />
                  <span className="font-bold text-green-700">{user.availability}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experiences Timeline */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {user.experiences.map((exp, index) => (
              <div 
                key={exp.id}
                className="group relative"
              >
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-8 border-2 border-blue-100 hover:border-blue-300">
                  
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${exp.color} rounded-xl flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                          {index + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-blue-600 font-bold mb-1">
                            <FaCalendar />
                            <span>{exp.period}</span>
                          </div>
                          <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {exp.role}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-3 text-gray-600 mb-4">
                        <div className="flex items-center gap-2">
                          <FaBriefcase className="text-blue-600" />
                          <span className="font-semibold">{exp.company}</span>
                        </div>
                        <span className="text-gray-400">•</span>
                        <div className="flex items-center gap-2">
                          <FaMapMarkerAlt className="text-gray-400" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide flex items-center gap-2">
                      <div className="w-1 h-5 bg-gradient-to-b from-blue-600 to-cyan-600 rounded-full"></div>
                      Réalisations clés
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                          <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mt-0.5">
                            <FaCheckCircle className="text-white text-xs" />
                          </div>
                          <span className="text-gray-700 font-medium">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide flex items-center gap-2">
                      <div className="w-1 h-5 bg-gradient-to-b from-blue-600 to-cyan-600 rounded-full"></div>
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span 
                          key={idx}
                          className={`px-4 py-2 bg-gradient-to-r ${exp.color} text-white rounded-xl text-sm font-bold shadow-md hover:scale-105 transition-transform`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Intéressé par mon profil ?
            </h2>
            <p className="text-xl text-blue-100 mb-10">
              N'hésitez pas à me contacter pour discuter de vos projets
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
                Me contacter
              </button>
              <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
                Télécharger mon CV
              </button>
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
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </section>
  );
};

export default Experience;