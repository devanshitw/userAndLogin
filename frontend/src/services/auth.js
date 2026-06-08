const getToken = () => {
  return localStorage.getItem('try-api-token');
}

const removeToken = () => {
  localStorage.removeItem('try-api-token');
}

const saveToken = (token) => {
  if (token) {
    localStorage.setItem('try-api-token', token);
  } else {
    localStorage.removeItem('try-api-token');
  }
}

const isAuthenticated = () => {
  return Boolean(getToken());
}

export { getToken, removeToken, saveToken, isAuthenticated };