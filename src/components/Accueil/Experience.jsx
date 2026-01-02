import React from 'react';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaStar, FaCheckCircle, FaGraduationCap, FaProjectDiagram, FaUniversity } from 'react-icons/fa';

const Experience = () => {
  const user = {
    name: "Nour Kallel",
    title: "Étudiante en Génie Logiciel et Systèmes d'Information",
    email: "nkallel04@gmail.com",
    phone: "+216 21 784 401",
    location: "Tunisie",
    experience: "Projets académiques et stage",
    availability: "À la recherche d'un stage PFE",
    bio: "Étudiante passionnée par le développement web et l'intelligence artificielle. Création de solutions innovantes avec React, Spring Boot, .NET, Flutter et intégration d'IA.",
    
    experiences: [
      {
        id: 1,
        period: "Juin 2025 - Juillet 2025",
        role: "Développeuse d'application web avec IA",
        company: "Centre de Recherches Numériques Sfax",
        location: "Sfax, Tunisie",
        type: "Stage d'été",
        description:
          "Développement d'une application web en intégrant l'intelligence artificielle pour la détection d'oliviers sur images satellites.",
        achievements: [
          "Participation au développement d'un projet de détection d'oliviers sur images satellites",
          "Utilisation de Python pour le traitement d'images et l'IA",
          "Apprentissage du deep learning (ANN, CNN, ResNet, ResNet18)",
          "Intégration HTML et Bootstrap pour l'interface utilisateur"
        ],
        technologies: ["Python", "HTML", "Bootstrap", "Deep Learning", "IA"],
        color: "from-green-600 to-emerald-500"
      },
      {
        id: 2,
        period: "2025",
        role: "Développeuse d'application web e-commerce",
        company: "Projet Académique",
        location: "Institut International de Technologie Sfax",
        type: "Projet Universitaire",
        description:
          "Développement d'une application e-commerce avec .NET pour la gestion des ventes et des clients.",
        achievements: [
          "Création d'une application e-commerce complète",
          "Gestion des ventes et des clients",
          "Création de diagrammes de classe et de cas d'utilisation",
          "Site e-commerce type 'Amazon' avec HTML, CSS, JavaScript"
        ],
        technologies: [".NET", "HTML", "CSS", "JavaScript", "UML"],
        color: "from-blue-500 to-cyan-500"
      },
      {
        id: 3,
        period: "2025",
        role: "Développeuse d'application Spring Boot",
        company: "Projet Académique",
        location: "Institut International de Technologie Sfax",
        type: "Projet Universitaire",
        description:
          "Développement d'une application Spring Boot pour la gestion d'une bibliothèque.",
        achievements: [
          "Gestion des clients, livres et réservations",
          "Création de diagrammes de classe et de cas d'utilisation",
          "Architecture MVC robuste",
          "Base de données relationnelle"
        ],
        technologies: ["Spring Boot", "Java", "MySQL", "UML"],
        color: "from-indigo-500 to-purple-500"
      },
      {
        id: 4,
        period: "2025",
        role: "Développeuse d'application mobile Flutter",
        company: "Projet Académique",
        location: "Institut International de Technologie Sfax",
        type: "Projet Mobile",
        description:
          "Développement d'une application mobile Flutter pour la gestion d'un restaurant.",
        achievements: [
          "Interface utilisateur moderne avec Flutter",
          "Gestion complète des fonctionnalités restaurant",
          "Expérience utilisateur optimisée",
          "Application cross-platform"
        ],
        technologies: ["Flutter", "Dart", "Mobile Development"],
        color: "from-sky-500 to-blue-500"
      },
      {
        id: 5,
        period: "2025",
        role: "Développeuse d'application web microservices",
        company: "Projet Académique",
        location: "Institut International de Technologie Sfax",
        type: "Projet Avancé",
        description:
          "Développement d'une application web basée sur une architecture microservices pour la gestion d'un restaurant.",
        achievements: [
          "Architecture microservices avec Spring Boot",
          "Base de données MySQL",
          "Services indépendants et scalables",
          "API REST bien structurée"
        ],
        technologies: ["Spring Boot", "Microservices", "MySQL", "REST API"],
        color: "from-orange-500 to-red-500"
      },
      {
        id: 6,
        period: "2024",
        role: "Développeuse de site web et base de données",
        company: "Projet Académique",
        location: "Institut International de Technologie Sfax",
        type: "Projet Universitaire",
        description:
          "Développement d'un site web et d'une base de données pour divers projets académiques.",
        achievements: [
          "Site web d'une pâtisserie sucrée avec HTML, CSS, JavaScript",
          "Projet base de données : gestion de voyages avec SQL Server",
          "Gestion des clients, réservations, employés et hôtels",
          "Conception et implémentation de schémas de base de données"
        ],
        technologies: ["HTML", "CSS", "JavaScript", "SQL Server", "Database Design"],
        color: "from-pink-500 to-rose-500"
      }
    ],

    education: [
      {
        period: "2023 - Présent",
        degree: "Licence en Informatique",
        speciality: "Génie Logiciel et Systèmes d'Information",
        institution: "Institut International de Technologie - Sfax",
        icon: <FaUniversity className="text-2xl" />,
        color: "from-blue-600 to-cyan-600"
      }
      // Baccalauréat retiré comme demandé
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
              Étudiante en Génie Logiciel
            </div>
            <h1 className="text-5xl font-black text-gray-900 mb-4">
              Mon <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Parcours</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              {user.experience} dans le développement web, mobile et l'intelligence artificielle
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
                <p className="text-gray-700 leading-relaxed mb-6">{user.bio}</p>
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-3 rounded-xl">
                  <FaBriefcase className="text-green-600 text-xl" />
                  <span className="font-bold text-green-700">{user.availability}</span>
                </div>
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
                
                {/* Education Section */}
                <div className="pt-4 border-t border-blue-100">
                  <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <FaGraduationCap className="text-blue-600" />
                    Formation Académique
                  </h4>
                  {user.education.map((edu, index) => (
                    <div key={index} className="mb-3 last:mb-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-blue-700">{edu.period}</span>
                      </div>
                      <p className="font-medium text-gray-800">{edu.degree} - {edu.speciality}</p>
                      {edu.institution && (
                        <p className="text-sm text-gray-600">{edu.institution}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experiences Timeline */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Mes <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Projets</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Projets académiques et expériences professionnelles développés durant mon parcours universitaire
            </p>
          </div>
          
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
                          <FaProjectDiagram className="text-xl" />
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
                      Réalisations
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
                      Technologies utilisées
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
              En recherche d'un stage PFE pour finaliser ma licence en génie logiciel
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