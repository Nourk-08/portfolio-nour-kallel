import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../../api/projectsApi';

function ProjectsPublic() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-4"></div>
          <p className="text-xl font-bold text-gray-700">
            Chargement des projets...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-8 max-w-lg">
          <p className="text-red-600 font-bold text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50 min-h-screen py-20">
      {/* Decorative Background */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-black text-gray-800 mb-12">
          <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Projets
          </span>
        </h1>

        {projects.length === 0 && (
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border-2 border-blue-100 p-12 text-center">
            <p className="text-xl font-bold text-gray-600">
              Aucun projet pour l'instant.
            </p>
          </div>
        )}

        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white/80 backdrop-blur-md rounded-3xl shadow-xl
                         hover:shadow-2xl transition-all transform hover:scale-[1.02]
                         border-2 border-blue-100 hover:border-blue-300 p-8"
            >
              <h2 className="text-3xl font-black text-gray-800 group-hover:text-blue-600 transition-colors mb-3">
                {project.title}
              </h2>

              <p className="mt-2 text-gray-600 text-lg leading-relaxed">
                {project.description}
              </p>

              <p className="text-base text-gray-500 mt-4 font-medium">
                <span className="font-bold text-gray-700">Stack : </span>
                {project.techStack?.join(', ')}
              </p>

              {/* 🔗 Bouton de redirection */}
              <Link
                to={`/projects/${project.id}`}
                className="inline-block mt-6 px-6 py-3 rounded-xl
                           bg-gradient-to-r from-blue-600 to-cyan-600
                           text-white font-bold text-lg shadow-lg
                           hover:shadow-xl transition-all transform hover:scale-105"
              >
                Voir le projet
              </Link>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}

export default ProjectsPublic;
