export const getUserFromStorage = () => {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setUserToStorage = (user) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('user', JSON.stringify(user));
  }
};

export const removeUserFromStorage = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('user');
  }
};