export const API_URL = 'http://localhost:8000/api';

export const fetchData = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const api = {
  getClients: () => fetchData('/clients/'),
  createClient: (data) => fetchData('/clients/', { method: 'POST', body: JSON.stringify(data) }),
  getReviews: (clientId) => fetchData(clientId ? `/reviews/?client_id=${clientId}` : '/reviews/'),
  createReview: (data) => fetchData('/reviews/', { method: 'POST', body: JSON.stringify(data) }),
  getContact: () => fetchData('/contact/'),
  createContact: (data) => fetchData('/contact/', { method: 'POST', body: JSON.stringify(data) }),
  getSkills: (category) => fetchData(category ? `/skills/?category=${category}` : '/skills/'),
  createSkill: (data) => fetchData('/skills/', { method: 'POST', body: JSON.stringify(data) }),
  getProjects: () => fetchData('/projects/'),
  createProject: (data) => fetchData('/projects/', { method: 'POST', body: JSON.stringify(data) }),
  getServices: () => fetchData('/services/'),
  createService: (data) => fetchData('/services/', { method: 'POST', body: JSON.stringify(data) }),
  getStats: () => fetchData('/stats/'),
};
