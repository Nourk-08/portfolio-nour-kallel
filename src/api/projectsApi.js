const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/projects`;

export async function getProjects() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function createProject(project) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });
  return res.json();
}

export async function updateProject(id, project) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });
  return res.json();
}

export async function deleteProject(id) {
  return fetch(`${API_URL}/${id}`, { method: "DELETE" });
}