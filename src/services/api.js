import axios from 'axios';

// Configuración base de axios para comunicación con el backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Instancia de axios con configuración base
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 10000 // Timeout de 10 segundos
});

// Interceptor para manejar errores de red
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Error de API:', error);
    throw new Error(error.response?.data?.message || 'Error de conexión');
  }
);

/**
 * Servicio para gestión de agricultores
 */
export const agricultoresService = {
  // Obtener todos los agricultores
  getAll: async () => {
    try {
      const response = await apiClient.get('/agricultores');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener agricultores: ' + error.message);
    }
  },

  // Obtener un agricultor por ID
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/agricultores/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener agricultor: ' + error.message);
    }
  },

  // Crear un nuevo agricultor
  create: async (data) => {
    try {
      const response = await apiClient.post('/agricultores', data);
      return response.data;
    } catch (error) {
      throw new Error('Error al crear agricultor: ' + error.message);
    }
  },

  // Actualizar un agricultor
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/agricultores/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar agricultor: ' + error.message);
    }
  },

  // Eliminar un agricultor
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/agricultores/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al eliminar agricultor: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de fincas
 */
export const fincasService = {
  // Obtener todas las fincas
  getAll: async () => {
    try {
      const response = await apiClient.get('/fincas');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener fincas: ' + error.message);
    }
  },

  // Obtener una finca por ID
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/fincas/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener finca: ' + error.message);
    }
  },

  // Crear una nueva finca
  create: async (data) => {
    try {
      const response = await apiClient.post('/fincas', data);
      return response.data;
    } catch (error) {
      throw new Error('Error al crear finca: ' + error.message);
    }
  },

  // Actualizar una finca
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/fincas/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar finca: ' + error.message);
    }
  },

  // Eliminar una finca
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/fincas/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al eliminar finca: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de animales
 */
export const animalesService = {
  // Obtener todos los animales
  getAll: async () => {
    try {
      const response = await apiClient.get('/animales');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener animales: ' + error.message);
    }
  },

  // Obtener un animal por ID
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/animales/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener animal: ' + error.message);
    }
  },

  // Crear un nuevo animal
  create: async (data) => {
    try {
      const response = await apiClient.post('/animales', data);
      return response.data;
    } catch (error) {
      throw new Error('Error al crear animal: ' + error.message);
    }
  },

  // Actualizar un animal
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/animales/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar animal: ' + error.message);
    }
  },

  // Eliminar un animal
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/animales/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al eliminar animal: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de vegetales
 */
export const vegetalesService = {
  // Obtener todos los vegetales
  getAll: async () => {
    try {
      const response = await apiClient.get('/vegetales');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener vegetales: ' + error.message);
    }
  },

  // Obtener un vegetal por ID
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/vegetales/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener vegetal: ' + error.message);
    }
  },

  // Crear un nuevo vegetal
  create: async (data) => {
    try {
      const response = await apiClient.post('/vegetales', data);
      return response.data;
    } catch (error) {
      throw new Error('Error al crear vegetal: ' + error.message);
    }
  },

  // Actualizar un vegetal
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/vegetales/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar vegetal: ' + error.message);
    }
  },

  // Eliminar un vegetal
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/vegetales/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al eliminar vegetal: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de preparados
 */
export const preparadosService = {
  // Obtener todos los preparados
  getAll: async () => {
    try {
      const response = await apiClient.get('/preparados');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener preparados: ' + error.message);
    }
  },

  // Obtener un preparado por ID
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/preparados/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener preparado: ' + error.message);
    }
  },

  // Crear un nuevo preparado
  create: async (data) => {
    try {
      const response = await apiClient.post('/preparados', data);
      return response.data;
    } catch (error) {
      throw new Error('Error al crear preparado: ' + error.message);
    }
  },

  // Actualizar un preparado
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/preparados/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar preparado: ' + error.message);
    }
  },

  // Eliminar un preparado
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/preparados/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al eliminar preparado: ' + error.message);
    }
  }
};

/**
 * Servicio para búsquedas generales
 */
export const searchService = {
  // Realizar búsqueda en todas las entidades
  search: async (term, category = 'todos') => {
    try {
      const response = await apiClient.get('/search', {
        params: { term, category }
      });
      return response.data;
    } catch (error) {
      throw new Error('Error al realizar búsqueda: ' + error.message);
    }
  }
};

export default apiClient; 