import React from 'react';
import { FaRocket, FaPlay, FaGithub, FaLinkedin, FaCode, FaLaptopCode, FaMobileAlt, FaDatabase, FaTools, FaPalette } from 'react-icons/fa';

const Hero = () => {
  const user = {
    name: "Eya Fersi",
    title: "Full-Stack Developer",
    tagline: "Transformer la créativité en code",
    description: "Étudiante passionnée par le développement web et les nouvelles technologies. Je crée des solutions innovantes et j'apprends constamment de nouvelles compétences.",
    stats: {
      projects: 10,
      clients: 0,
      support: "24/7"
    },
    socials: {
      github: "https://github.com/eyafersi",
      linkedin: "https://www.linkedin.com/in/fersi-eya-511a30239/"
    },
    email: "eyafersi38@gmail.com",
    location: "Tunisie"
  };

  const skills = [
    { icon: <FaCode />, name: "React.js", description: "Interfaces modernes", color: "from-blue-500 to-cyan-500" },
    { icon: <FaLaptopCode />, name: "Laravel", description: "Backend robuste", color: "from-red-500 to-orange-500" },
    { icon: <FaMobileAlt />, name: "Flutter", description: "Apps mobiles", color: "from-blue-600 to-sky-500" },
    { icon: <FaDatabase />, name: "MySQL", description: "Bases de données", color: "from-indigo-500 to-blue-500" },
    { icon: <FaTools />, name: "Spring Boot", description: "Java Backend", color: "from-green-500 to-emerald-500" },
    { icon: <FaPalette />, name: "UI/UX", description: "Design créatif", color: "from-pink-500 to-purple-500" }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50 min-h-screen flex items-center">
        {/* Decorative Background Elements */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all animate-fade-in mb-8">
              <span className="text-xl">🚀</span>
              <span>{user.location} • Disponible pour projets</span>
            </div>
            
            {/* Main Title */}
            <div className="space-y-6 mb-8">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight">
                <span className="text-gray-800 block mb-2">Bonjour, je suis</span>
                <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] block">
                  {user.name}
                </span>
              </h1>
              
              <div className="inline-block bg-white rounded-2xl px-8 py-4 shadow-xl border-2 border-blue-100">
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  {user.title}
                </h2>
              </div>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium mb-12">
              {user.description}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <button className="group relative bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-10 py-5 rounded-2xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all flex items-center gap-3 shadow-xl hover:shadow-2xl transform hover:scale-105">
                <FaRocket className="group-hover:rotate-45 transition-transform duration-300 text-xl" />
                Voir mes projets
              </button>
              <button className="group bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center gap-3 shadow-lg hover:shadow-xl border-2 border-blue-200 transform hover:scale-105">
                <FaPlay className="group-hover:translate-x-1 transition-transform text-xl" />
                Me contacter
              </button>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4 justify-center mb-12">
              <a 
                href={user.socials.github} 
                className="group bg-gradient-to-br from-gray-800 to-gray-900 text-white p-5 rounded-2xl hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="text-2xl group-hover:rotate-12 transition-transform" />
              </a>
              <a 
                href={user.socials.linkedin} 
                className="group bg-gradient-to-br from-blue-600 to-blue-700 text-white p-5 rounded-2xl hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="text-2xl group-hover:rotate-12 transition-transform" />
              </a>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border-2 border-blue-100 hover:border-blue-300 transition-all hover:scale-105">
                <p className="text-5xl font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">{user.stats.projects}+</p>
                <p className="text-gray-600 font-bold">Projets réalisés</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border-2 border-cyan-100 hover:border-cyan-300 transition-all hover:scale-105">
                <p className="text-5xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">{user.stats.clients}%</p>
                <p className="text-gray-600 font-bold">Clients satisfaits</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border-2 border-green-100 hover:border-green-300 transition-all hover:scale-105">
                <p className="text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">{user.stats.support}</p>
                <p className="text-gray-600 font-bold">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
              MES COMPÉTENCES
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">
              Technologies <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Maîtrisées</span>
            </h2>
            <p className="text-xl text-gray-600">Les outils que j'utilise pour créer des solutions innovantes</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 hover:-translate-y-2 border-2 border-blue-100 hover:border-blue-300"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${skill.color} rounded-2xl flex items-center justify-center text-white text-4xl mb-6 group-hover:rotate-12 group-hover:scale-110 transition-all shadow-lg`}>
                  {skill.icon}
                </div>
                <h3 className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors mb-2">
                  {skill.name}
                </h3>
                <p className="text-gray-600 font-medium">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Prêt à démarrer votre projet ?
            </h2>
            <p className="text-xl text-blue-100 mb-10">
              Collaborons ensemble pour transformer vos idées en réalité digitale
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
                Démarrer un projet
              </button>
              <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
                Télécharger mon CV
              </button>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-gradient { animation: gradient 3s linear infinite; }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
      `}</style>
    </>
  );
};

export default Hero;