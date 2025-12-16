import React from 'react';
import { FaEdit, FaTrash, FaCheckCircle, FaClock, FaCode, FaExternalLinkAlt } from 'react-icons/fa';

function ProjectsTable({ projects, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border-2 border-blue-100 p-12 text-center animate-fade-in">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-4"></div>
        <p className="text-xl font-bold text-gray-600">Chargement des projets...</p>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const statusLower = (status || 'draft').toLowerCase();
    
    const statusStyles = {
      published: {
        bg: 'bg-gradient-to-r from-green-500 to-emerald-500',
        icon: <FaCheckCircle />,
        text: 'Publié'
      },
      draft: {
        bg: 'bg-gradient-to-r from-yellow-500 to-orange-500',
        icon: <FaClock />,
        text: 'Brouillon'
      },
      archived: {
        bg: 'bg-gradient-to-r from-gray-500 to-slate-500',
        icon: <FaCode />,
        text: 'Archivé'
      }
    };

    const style = statusStyles[statusLower] || statusStyles.draft;

    return (
      <span className={`${style.bg} text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 w-fit shadow-lg`}>
        {style.icon}
        {style.text}
      </span>
    );
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border-2 border-blue-100 overflow-hidden animate-fade-in">
      {/* Table Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-6">
        <h3 className="text-2xl font-black text-white flex items-center gap-3">
          <FaCode className="text-3xl" />
          Liste des projets
          <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm ml-2">
            {projects.length}
          </span>
        </h3>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gradient-to-r from-blue-50 to-cyan-50">
            <tr>
              <th className="px-8 py-4 text-left font-black text-gray-700 text-sm uppercase tracking-wider">
                Titre du projet
              </th>
              <th className="px-8 py-4 text-left font-black text-gray-700 text-sm uppercase tracking-wider">
                Technologies
              </th>
              <th className="px-8 py-4 text-left font-black text-gray-700 text-sm uppercase tracking-wider">
                Statut
              </th>
              <th className="px-8 py-4 text-right font-black text-gray-700 text-sm uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-blue-50">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-8 py-12 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <FaCode className="text-6xl text-gray-300" />
                    <p className="text-xl font-bold text-gray-600">Aucun projet pour le moment</p>
                    <p className="text-gray-500">Commencez par créer votre premier projet !</p>
                  </div>
                </td>
              </tr>
            ) : (
              projects.map((project, index) => (
                <tr 
                  key={project.id}
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 transition-all group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Title */}
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full group-hover:scale-150 transition-transform"></div>
                      <span className="text-gray-900 font-bold text-base group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </span>
                    </div>
                  </td>

                  {/* Tech Stack */}
                  <td className="px-8 py-6">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack && project.techStack.length > 0 ? (
                        project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm hover:shadow-md hover:scale-105 transition-all"
                          >
                            {tech}
                          </span>
                        ))
                      ) : (
                        <span className="text-gray-400 text-sm italic">Aucune technologie</span>
                      )}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-8 py-6">
                    {getStatusBadge(project.status)}
                  </td>

                  {/* Actions */}
                  <td className="px-8 py-6 text-right">
                    <div className="flex gap-2 justify-end">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-xl font-bold hover:from-green-600 hover:to-emerald-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                          title="Voir le projet"
                        >
                          <FaExternalLinkAlt className="group-hover/btn:rotate-12 transition-transform" />
                          <span className="text-sm">Voir</span>
                        </a>
                      )}
                      <button
                        onClick={() => onEdit(project)}
                        className="group/btn bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-xl font-bold hover:from-blue-600 hover:to-cyan-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                        title="Modifier le projet"
                      >
                        <FaEdit className="group-hover/btn:rotate-12 transition-transform" />
                        <span className="text-sm">Modifier</span>
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
                            onDelete(project.id);
                          }
                        }}
                        className="group/btn bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-xl font-bold hover:from-red-600 hover:to-pink-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                        title="Supprimer le projet"
                      >
                        <FaTrash className="group-hover/btn:rotate-12 transition-transform" />
                        <span className="text-sm">Supprimer</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      {projects.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-8 py-4 border-t-2 border-blue-100">
          <p className="text-sm font-bold text-gray-600">
            Total : <span className="text-blue-600">{projects.length}</span> projet{projects.length > 1 ? 's' : ''}
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
      `}</style>
    </div>
  );
}

export default ProjectsTable;