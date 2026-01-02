import React from 'react';
import { FaCode, FaRocket, FaUsers, FaLightbulb, FaCheckCircle, FaGraduationCap, FaStar, FaBrain, FaLeaf } from 'react-icons/fa';

const About = () => {
  const user = {
    name: "Kallel Nour",
    title: "Développeuse Full-Stack & Créatrice de Solutions Digitales",
    tagline: "Allier créativité, technologie et performance",
    
    mainDescription: 
      "Développeuse passionnée par la création de plateformes web modernes en intégrant l'IA, j'accompagne les entreprises et professionnels dans leur transformation digitale. Mon objectif : concevoir des solutions simples, performantes et élégantes, adaptées aux besoins réels des utilisateurs.",

    mission: 
      "Je m'engage à offrir des services de développement fiables, rapides et basés sur les meilleures technologies modernes, en garantissant une excellente expérience utilisateur et une performance optimale.",

    stats: {
      projects: 10,
      clients: 0,
      satisfaction: 100,
      yearsExp: 0
    },

    features: [
      {
        icon: <FaCode className="text-3xl" />,
        title: "Développement moderne",
        description: 
          "Création d'applications web performantes en React et ASP.NET, avec une architecture claire et un code maintenable.",
        color: "from-blue-500 to-cyan-500"
      },
      {
        icon: <FaRocket className="text-3xl" />,
        title: "Respect des délais",
        description: 
          "Méthodologie de travail structurée, communication continue et livraisons rapides avec un haut niveau de qualité.",
        color: "from-orange-500 to-red-500"
      },
      {
        icon: <FaBrain className="text-3xl" />,
        title: "Projet IA : Détection d'oliviers",
        description: 
          "Développement d'une application web Flask avec IA pour la détection et analyse d'oliviers à partir d'images satellitaires.",
        color: "from-green-600 to-emerald-600"
      },
      {
        icon: <FaLightbulb className="text-3xl" />,
        title: "Solutions innovantes",
        description: 
          "Veille technologique constante pour proposer des projets modernes : API, mobile, e-commerce, automatisation…",
        color: "from-yellow-500 to-orange-500"
      }
    ],

    expertise: [
      "Développement d'applications web avec React.js et ASP.NET MVC",
      "Création d'une application de détection d'oliviers avec IA utilisant Flask et TensorFlow pour l'analyse d'images satellitaires et agricoles",
      "Création de plateformes e-commerce avec gestion de panier et paiement",
      "Développement mobile Flutter (UI, intégration API, IA légère)",
      "Conception de bases de données avec MySQL, SQL Server et PostgreSQL",
      "Création d'interfaces modernes avec TailwindCSS & Bootstrap",
      "Intégration API REST, authentification JWT & sécurité",
      "Optimisation SEO et performance web",
    ],

    values: [
      {
        title: "Professionnalisme",
        description: "Engagement total et respect des bonnes pratiques du développement.",
        icon: "⚡",
        color: "from-blue-500 to-cyan-500"
      },
      {
        title: "Innovation",
        description: "Solutions modernes et adaptées aux nouveaux besoins digitaux.",
        icon: "💡",
        color: "from-orange-500 to-yellow-500"
      },
      {
        title: "Fiabilité",
        description: "Livraisons sérieuses et accompagnement tout au long du projet.",
        icon: "🎯",
        color: "from-green-500 to-emerald-500"
      }
    ],

    education: [
      {
        icon: <FaGraduationCap />,
        degree: "Licence en Informatique — Génie Logiciel",
        school: "Institut Supérieur des Sciences Appliquées et de Technologie",
        year: "2025"
      }
    ]
  };

  return (
    <section className="bg-white">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 py-24 sm:py-32">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg mb-6">
              <FaStar className="text-yellow-300" />
              {user.tagline}
            </div>
            <h1 className="text-5xl font-black tracking-tight text-gray-900 sm:text-6xl mb-6">
              À propos de <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">moi</span>
            </h1>
            <p className="text-xl leading-8 text-gray-700 font-medium">
              {user.mainDescription}
            </p>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {[
                { value: user.stats.projects, label: "Projets développés", color: "from-blue-600 to-cyan-600" },
                { value: user.stats.clients, label: "Clients accompagnés", color: "from-cyan-600 to-blue-600" },
                { value: user.stats.satisfaction, label: "Satisfaction", suffix: "%", color: "from-green-600 to-emerald-600" },
                { value: user.stats.yearsExp, label: "Années d'expérience", color: "from-orange-600 to-red-600" }
              ].map((stat, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 text-center hover:scale-105 transition-all border-2 border-blue-100 hover:border-blue-300">
                  <div className={`text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                    {stat.value}{stat.suffix || '+'}
                  </div>
                  <div className="text-sm text-gray-600 font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-bold text-blue-600 mb-3">Pourquoi me choisir ?</h2>
            <p className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl mb-6">
              Un partenaire digital <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">fiable</span>
            </p>
            <p className="text-lg text-gray-700">{user.mission}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {user.features.map((feature, index) => (
              <div 
                key={index}
                className="group relative bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-blue-100 hover:border-blue-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expertise Section - Full Width */}
      <div className="py-24 sm:py-32 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-bold text-blue-600 mb-3">Mon Expertise</h2>
            <p className="text-4xl font-black text-gray-900 mb-6">
              Compétences <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Techniques</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {user.expertise.map((skill, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <FaCheckCircle className="text-white text-sm" />
                </div>
                <p className="text-gray-700 font-medium leading-relaxed">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-bold text-blue-600 mb-3">Mes Valeurs</h2>
            <p className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
              Ce qui guide mon <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">travail</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {user.values.map((value, index) => (
              <div 
                key={index}
                className="group relative bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-blue-100 hover:border-blue-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Education */}
      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-bold text-blue-100 mb-3">Formation</h2>
            <p className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Mon Parcours Académique
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            {user.education.map((edu, index) => (
              <div 
                key={index}
                className="flex items-start gap-6 bg-white/10 backdrop-blur-md p-8 rounded-3xl hover:bg-white/20 transition-all shadow-xl"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 text-3xl shadow-lg">
                  {edu.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-blue-100 mb-2 text-lg">{edu.school}</p>
                  <p className="text-blue-200 font-semibold">{edu.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 rounded-[3rem] px-8 py-20 shadow-2xl">
            <div className="absolute inset-0 bg-grid-white/10"></div>
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl mb-6">
                Envie de collaborer ?
              </h2>
              <p className="text-xl leading-8 text-blue-100 mb-10">
                Contactez-moi pour discuter de vos besoins et construire ensemble une solution digitale efficace.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto rounded-2xl bg-white px-8 py-4 text-lg font-bold text-blue-600 shadow-xl hover:bg-blue-50 transition-all transform hover:scale-105">
                  Me contacter
                </button>
               <button className="w-full sm:w-auto rounded-2xl bg-white px-8 py-4 text-lg font-bold text-blue-600 shadow-xl hover:bg-blue-50 transition-all transform hover:scale-105">
               Voir mes projets
              </button>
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
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </section>
  );
};

export default About;