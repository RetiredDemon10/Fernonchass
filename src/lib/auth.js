/* Front-end demo authentication — no server involved. */
const USERS_KEY = 'fernonchass.users';
const SESSION_KEY = 'fernonchass.session';

export function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
  catch { return []; }
}

export async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function register({ firstName, lastName, email, phone, password }) {
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('An account with this email already exists.');
  }
  const user = {
    id: Date.now().toString(),
    firstName, lastName, email, phone,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  return user;
}

export async function login(email, password, remember = true) {
  const hash = await hashPassword(password);
  const user = getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.passwordHash !== hash) {
    throw new Error('We could not match that email and password.');
  }
  const session = { id: user.id, email: user.email, firstName: user.firstName };
  const store = remember ? localStorage : sessionStorage;
  store.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY) || 'null');
  } catch { return null; }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}
