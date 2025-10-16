/**
 * Base API URL from environment variables, defaults to localhost if not set
 * Use VITE_API_URL in .env file to override this value in development
 */
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/';

/**
 * Authenticate user with email and password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise<Object>} Response containing JWT token if successful
 */
export async function login(email, password) {
  const res = await fetch(`${API_URL}api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

// JWT Token Management Functions
/**
 * Retrieve JWT token from localStorage
 * @returns {string|null} The stored JWT token or null if not found
 */
export function getToken() { return localStorage.getItem('token'); }

/**
 * Store JWT token in localStorage
 * @param {string} t - JWT token to store
 */
export function setToken(t) { localStorage.setItem('token', t); }

/**
 * Remove JWT token from localStorage during logout
 */
export function removeToken() { localStorage.removeItem('token'); }

/**
 * Fetch all agents from the backend
 * @returns {Promise<Array>} List of agents
 */
export async function fetchAgents() {
  const res = await fetch(`${API_URL}api/agents`, { headers: { Authorization: `Bearer ${getToken()}` } });
  return res.json();
}

/**
 * Create a new agent
 * @param {Object} payload - Agent data containing required fields
 * @returns {Promise<Object>} Created agent data
 */
export async function createAgent(payload) {
  const res = await fetch(`${API_URL}api/agents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
    body: JSON.stringify(payload)
  });
  return res.json();
}

/**
 * Fetch agent contact list for the admin dashboard
 * @returns {Promise<Response>} Raw response object containing contact list data
 */
export async function getAgentContactList() {
    const res = await fetch(`${API_URL}api/admin/dashboard`, { headers: { Authorization: `Bearer ${getToken()}` } });
    return res;
}

/**
 * Delete a contact by ID
 * @param {string} id - ID of the contact to delete
 * @returns {Promise<Object>} Response confirming deletion
 */
export async function deleteContact(id) {
  const res = await fetch(`${API_URL}api/admin/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  return res.json();
}

/**
 * Upload a file to the server
 * @param {FormData} formData - FormData object containing the file to upload
 * @returns {Promise<Object>} Response with upload status and file details
 */
export async function uploadFile(formData) {
  const res = await fetch(`${API_URL}api/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData
  });
  return res.json();
}
