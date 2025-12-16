// src/components/Admin/ProjectForm.jsx
import { useEffect, useRef, useState } from 'react';

function ProjectForm({ initialProject, onCreate, onUpdate, onCancel }) {
  const [title, setTitle] = useState(initialProject?.title || '');
  const [description, setDescription] = useState(initialProject?.description || '');
  const [techStack, setTechStack] = useState(
    initialProject?.techStack?.join(', ') || ''
  );
  const [status, setStatus] = useState(initialProject?.status || 'draft');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const isEditMode = Boolean(initialProject);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    
    if (!title.trim()) {
      setError('Le titre est obligatoire');
      return;
    }

    const payload = {
      ...initialProject,
      title: title.trim(),
      description: description.trim(),
      techStack: techStack
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      status,
    };

    try {
      setLoading(true);
      if (isEditMode) {
        await onUpdate(initialProject.id, payload);
      } else {
        await onCreate(payload);
      }
      
      // reset si création
      if (!isEditMode) {
        setTitle('');
        setDescription('');
        setTechStack('');
        setStatus('draft');
        titleRef.current?.focus();
      }
    } catch (err) {
      setError(err.message || 'Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border-2 border-blue-100 p-8 animate-fade-in">
      <h2 className="text-3xl font-black text-gray-800 mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
        {isEditMode ? 'Modifier le projet' : 'Ajouter un projet'}
      </h2>
      
      {error && (
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 mb-6 animate-fade-in">
          <p className="text-red-600 font-bold">{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Titre
          </label>
          <input
            ref={titleRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full rounded-xl border-2 border-blue-200 px-4 py-3 text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all hover:border-blue-300"
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full rounded-xl border-2 border-blue-200 px-4 py-3 text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all resize-none hover:border-blue-300"
            rows={3}
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Stack technique (séparée par des virgules)
          </label>
          <input
            type="text"
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            className="mt-1 block w-full rounded-xl border-2 border-blue-200 px-4 py-3 text-base font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all hover:border-blue-300"
            placeholder="React, Node.js, MySQL"
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Statut
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 block w-full rounded-xl border-2 border-blue-200 px-4 py-3 text-base font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all hover:border-blue-300 bg-white cursor-pointer"
          >
            <option value="draft">Brouillon</option>
            <option value="online">En ligne</option>
            <option value="archived">Archivé</option>
          </select>
        </div>

        <div className="flex items-center gap-4 pt-6 border-t-2 border-blue-100">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-4 text-base font-bold text-white hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:transform-none"
          >
            {isEditMode
              ? loading ? 'Mise à jour...' : 'Mettre à jour'
              : loading ? 'Ajout...' : 'Ajouter'}
          </button>
          
          {isEditMode && (
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center rounded-2xl border-2 border-gray-300 bg-white px-8 py-4 text-base font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Annuler
            </button>
          )}
        </div>
      </form>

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

export default ProjectForm;