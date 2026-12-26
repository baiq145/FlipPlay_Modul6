
const API_BASE_URL = '/api';

/**
 * Fungsi terpusat untuk seluruh request API FlipPlay.
 */
async function apiFetch(endpoint, options = {}) {
    return fetch(`${API_BASE_URL}${endpoint}`, options);
}
