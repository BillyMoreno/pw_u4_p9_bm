import axios from "axios";
import AuthClient from './Auth';

const API_BASE = "/api/v1/matricula";

const consultarTodos = async () => {
  try {
    if (!AuthClient.isAuthenticated()) {
      throw new Error("No autenticado. Por favor inicie sesión.");
    }
    
    const response = await axios.get(`${API_BASE}/estudiantes`);
    return response.data;
  } catch (error) {
    console.error("Error al consultar estudiantes:", error.response?.data || error.message);
    throw error;
  }
};

const consultarPorId = async (id) => {
  try {
    if (!AuthClient.isAuthenticated()) {
      throw new Error("No autenticado");
    }
    
    if (!id) throw new Error("ID es requerido");
    const response = await axios.get(`${API_BASE}/estudiantes/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al consultar estudiante ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

const crear = async (data) => {
  try {
    if (!AuthClient.isAuthenticated()) {
      throw new Error("No autenticado");
    }
    
    if (!data) throw new Error("Datos son requeridos");
    const response = await axios.post(`${API_BASE}/estudiantes`, data);
    return response.data;
  } catch (error) {
    console.error("Error al crear estudiante:", error.response?.data || error.message);
    throw error;
  }
};

const actualizar = async (id, data) => {
  try {
    if (!AuthClient.isAuthenticated()) {
      throw new Error("No autenticado");
    }
    
    if (!id) throw new Error("ID es requerido");
    if (!data) throw new Error("Datos son requeridos");
    const response = await axios.put(`${API_BASE}/estudiantes/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`Error al actualizar estudiante ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

const actualizarParcial = async (id, data) => {
  try {
    if (!AuthClient.isAuthenticated()) {
      throw new Error("No autenticado");
    }
    
    if (!id) throw new Error("ID es requerido");
    if (!data) throw new Error("Datos son requeridos");
    const response = await axios.patch(`${API_BASE}/estudiantes/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`Error al actualizar estudiante ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

const eliminar = async (id) => {
  try {
    if (!AuthClient.isAuthenticated()) {
      throw new Error("No autenticado");
    }
    
    if (!id) throw new Error("ID es requerido");
    const response = await axios.delete(`${API_BASE}/estudiantes/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al eliminar estudiante ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

export default {
  consultarTodos,
  consultarPorId,
  crear,
  actualizar,
  actualizarParcial,
  eliminar,
};