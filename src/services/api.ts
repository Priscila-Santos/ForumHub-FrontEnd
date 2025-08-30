import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,    // se precisar enviar cookies ou sessão
})


api.interceptors.request.use(config => {
  // Se for rota de login ou registro, não anexa token
  if (config.url?.endsWith('/login') || config.url?.endsWith('/usuario')) {
    return config;
  }

  const token = localStorage.getItem('jwt');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});