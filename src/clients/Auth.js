import axios from "axios";

const API_BASE = "/api/v1";

class AuthClient {
  constructor() {
    this.setupInterceptors();
  }

  setupInterceptors() {
    // Interceptor para agregar token
    axios.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token && this.isAuthenticated()) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Interceptor para manejar errores
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          this.logout();
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async login(usuario, contrasena) {
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        usuario,
        contrasena,
      });
      
      if (response.data.accessToken) {
        this.saveAuthData(response.data);
        return response.data;
      }
      throw new Error("No se recibió token");
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      throw error;
    }
  }

  saveAuthData(authData) {
    localStorage.setItem("token", authData.accessToken);
    localStorage.setItem("role", authData.role);
    localStorage.setItem("expiresAt", authData.expiresAt);
    localStorage.setItem("usuario", authData.usuario);
  }

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("expiresAt");
    localStorage.removeItem("usuario");
    delete axios.defaults.headers.common["Authorization"];
  }

  isAuthenticated() {
    const token = this.getToken();
    const expiresAt = localStorage.getItem("expiresAt");
    
    if (!token || !expiresAt) return false;
    
    const ahora = Math.floor(Date.now() / 1000);
    return ahora < parseInt(expiresAt);
  }

  getToken() {
    return localStorage.getItem("token");
  }

  getRole() {
    return localStorage.getItem("role");
  }

  getUsuario() {
    return localStorage.getItem("usuario");
  }

  async initAdmin() {
    try {
      const response = await axios.get(`${API_BASE}/auth/init-admin`);
      return response.data;
    } catch (error) {
      console.error("Error inicializando admin:", error);
      throw error;
    }
  }
}

export default new AuthClient();