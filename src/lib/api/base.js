export async function apiFetch(url, errorMessage, options = {}) {
  try {
    // Jika URL dimulai dengan /api/, arahkan ke Laravel backend
    if (url.startsWith('/api/')) {
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
      url = `${backendUrl}${url}`;
    }

    const response = await fetch(url, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || errorMessage);
    }

    if (data && data.message) {
      return data;
    }
    if (data && data.tasks && Array.isArray(data.tasks.data)) {
      return data.tasks.data;
    }
    if (data && data.data && Array.isArray(data.data.data)) {
      return data.data.data;
    }
    if (data && Array.isArray(data.data)) {
      return data.data;
    }
    if (Array.isArray(data)) {
      return data;
    }
    if ((data && data.data === null) || (data && data.tasks === null)) {
      return [];
    }

    if (data && typeof data === 'object') {
      return data;
    }

    throw new Error(`Format data API tidak dikenal dari ${url}`);
  } catch (err) {
    throw err;
  }
}
