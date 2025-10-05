export const setAuthToken = (token, role) => {
  localStorage.setItem('token', token);
  localStorage.setItem('userRole', role);
};

export const getAuthToken = () => {
  return localStorage.getItem('token');
};

export const getUserRole = () => {
  return localStorage.getItem('userRole');
};

export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userEmail');
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export const setUserEmail = (email) => {
  localStorage.setItem('userEmail', email);
};

export const getUserEmail = () => {
  return localStorage.getItem('userEmail');
};
