import {
  getAgricultores,
  saveAgricultores,
  getFincas,
  saveFincas,
  getAnimales,
  saveAnimales,
  getVegetales,
  saveVegetales,
  getPreparados,
  savePreparados,
  generateId,
  initializeSampleData
} from './localStorage';

// Inicializar datos de ejemplo al cargar el módulo
initializeSampleData();

/**
 * Servicio para gestión de agricultores (Almacenamiento Local)
 */
export const agricultoresService = {
  // Obtener todos los agricultores
  getAll: async () => {
    try {
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 300));
      return getAgricultores();
    } catch (error) {
      throw new Error('Error al obtener agricultores: ' + error.message);
    }
  },

  // Obtener un agricultor por ID
  getById: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      const agricultores = getAgricultores();
      const agricultor = agricultores.find(a => a.id === id);
      if (!agricultor) {
        throw new Error('Agricultor no encontrado');
      }
      return agricultor;
    } catch (error) {
      throw new Error('Error al obtener agricultor: ' + error.message);
    }
  },

  // Crear un nuevo agricultor
  create: async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const agricultores = getAgricultores();
      const newAgricultor = {
        ...data,
        id: generateId(),
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      };
      agricultores.push(newAgricultor);
      saveAgricultores(agricultores);
      return newAgricultor;
    } catch (error) {
      throw new Error('Error al crear agricultor: ' + error.message);
    }
  },

  // Actualizar un agricultor
  update: async (id, data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const agricultores = getAgricultores();
      const index = agricultores.findIndex(a => a.id === id);
      if (index === -1) {
        throw new Error('Agricultor no encontrado');
      }
      agricultores[index] = { ...agricultores[index], ...data };
      saveAgricultores(agricultores);
      return agricultores[index];
    } catch (error) {
      throw new Error('Error al actualizar agricultor: ' + error.message);
    }
  },

  // Eliminar un agricultor
  delete: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const agricultores = getAgricultores();
      const filteredAgricultores = agricultores.filter(a => a.id !== id);
      if (filteredAgricultores.length === agricultores.length) {
        throw new Error('Agricultor no encontrado');
      }
      saveAgricultores(filteredAgricultores);
      return { message: 'Agricultor eliminado exitosamente' };
    } catch (error) {
      throw new Error('Error al eliminar agricultor: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de fincas (Almacenamiento Local)
 */
export const fincasService = {
  // Obtener todas las fincas
  getAll: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      return getFincas();
    } catch (error) {
      throw new Error('Error al obtener fincas: ' + error.message);
    }
  },

  // Obtener una finca por ID
  getById: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      const fincas = getFincas();
      const finca = fincas.find(f => f.id === id);
      if (!finca) {
        throw new Error('Finca no encontrada');
      }
      return finca;
    } catch (error) {
      throw new Error('Error al obtener finca: ' + error.message);
    }
  },

  // Crear una nueva finca
  create: async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const fincas = getFincas();
      const newFinca = {
        ...data,
        id: generateId(),
        fechaRegistro: new Date().toISOString(),
        estado: 'activa'
      };
      fincas.push(newFinca);
      saveFincas(fincas);
      return newFinca;
    } catch (error) {
      throw new Error('Error al crear finca: ' + error.message);
    }
  },

  // Actualizar una finca
  update: async (id, data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const fincas = getFincas();
      const index = fincas.findIndex(f => f.id === id);
      if (index === -1) {
        throw new Error('Finca no encontrada');
      }
      fincas[index] = { ...fincas[index], ...data };
      saveFincas(fincas);
      return fincas[index];
    } catch (error) {
      throw new Error('Error al actualizar finca: ' + error.message);
    }
  },

  // Eliminar una finca
  delete: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const fincas = getFincas();
      const filteredFincas = fincas.filter(f => f.id !== id);
      if (filteredFincas.length === fincas.length) {
        throw new Error('Finca no encontrada');
      }
      saveFincas(filteredFincas);
      return { message: 'Finca eliminada exitosamente' };
    } catch (error) {
      throw new Error('Error al eliminar finca: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de animales (Almacenamiento Local)
 */
export const animalesService = {
  // Obtener todos los animales
  getAll: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      return getAnimales();
    } catch (error) {
      throw new Error('Error al obtener animales: ' + error.message);
    }
  },

  // Obtener un animal por ID
  getById: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      const animales = getAnimales();
      const animal = animales.find(a => a.id === id);
      if (!animal) {
        throw new Error('Animal no encontrado');
      }
      return animal;
    } catch (error) {
      throw new Error('Error al obtener animal: ' + error.message);
    }
  },

  // Crear un nuevo animal
  create: async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const animales = getAnimales();
      const newAnimal = {
        ...data,
        id: generateId(),
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      };
      animales.push(newAnimal);
      saveAnimales(animales);
      return newAnimal;
    } catch (error) {
      throw new Error('Error al crear animal: ' + error.message);
    }
  },

  // Actualizar un animal
  update: async (id, data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const animales = getAnimales();
      const index = animales.findIndex(a => a.id === id);
      if (index === -1) {
        throw new Error('Animal no encontrado');
      }
      animales[index] = { ...animales[index], ...data };
      saveAnimales(animales);
      return animales[index];
    } catch (error) {
      throw new Error('Error al actualizar animal: ' + error.message);
    }
  },

  // Eliminar un animal
  delete: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const animales = getAnimales();
      const filteredAnimales = animales.filter(a => a.id !== id);
      if (filteredAnimales.length === animales.length) {
        throw new Error('Animal no encontrado');
      }
      saveAnimales(filteredAnimales);
      return { message: 'Animal eliminado exitosamente' };
    } catch (error) {
      throw new Error('Error al eliminar animal: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de vegetales (Almacenamiento Local)
 */
export const vegetalesService = {
  // Obtener todos los vegetales
  getAll: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      return getVegetales();
    } catch (error) {
      throw new Error('Error al obtener vegetales: ' + error.message);
    }
  },

  // Obtener un vegetal por ID
  getById: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      const vegetales = getVegetales();
      const vegetal = vegetales.find(v => v.id === id);
      if (!vegetal) {
        throw new Error('Vegetal no encontrado');
      }
      return vegetal;
    } catch (error) {
      throw new Error('Error al obtener vegetal: ' + error.message);
    }
  },

  // Crear un nuevo vegetal
  create: async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const vegetales = getVegetales();
      const newVegetal = {
        ...data,
        id: generateId(),
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      };
      vegetales.push(newVegetal);
      saveVegetales(vegetales);
      return newVegetal;
    } catch (error) {
      throw new Error('Error al crear vegetal: ' + error.message);
    }
  },

  // Actualizar un vegetal
  update: async (id, data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const vegetales = getVegetales();
      const index = vegetales.findIndex(v => v.id === id);
      if (index === -1) {
        throw new Error('Vegetal no encontrado');
      }
      vegetales[index] = { ...vegetales[index], ...data };
      saveVegetales(vegetales);
      return vegetales[index];
    } catch (error) {
      throw new Error('Error al actualizar vegetal: ' + error.message);
    }
  },

  // Eliminar un vegetal
  delete: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const vegetales = getVegetales();
      const filteredVegetales = vegetales.filter(v => v.id !== id);
      if (filteredVegetales.length === vegetales.length) {
        throw new Error('Vegetal no encontrado');
      }
      saveVegetales(filteredVegetales);
      return { message: 'Vegetal eliminado exitosamente' };
    } catch (error) {
      throw new Error('Error al eliminar vegetal: ' + error.message);
    }
  }
};

/**
 * Servicio para gestión de preparados (Almacenamiento Local)
 */
export const preparadosService = {
  // Obtener todos los preparados
  getAll: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      return getPreparados();
    } catch (error) {
      throw new Error('Error al obtener preparados: ' + error.message);
    }
  },

  // Obtener un preparado por ID
  getById: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      const preparados = getPreparados();
      const preparado = preparados.find(p => p.id === id);
      if (!preparado) {
        throw new Error('Preparado no encontrado');
      }
      return preparado;
    } catch (error) {
      throw new Error('Error al obtener preparado: ' + error.message);
    }
  },

  // Crear un nuevo preparado
  create: async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const preparados = getPreparados();
      const newPreparado = {
        ...data,
        id: generateId(),
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      };
      preparados.push(newPreparado);
      savePreparados(preparados);
      return newPreparado;
    } catch (error) {
      throw new Error('Error al crear preparado: ' + error.message);
    }
  },

  // Actualizar un preparado
  update: async (id, data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const preparados = getPreparados();
      const index = preparados.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error('Preparado no encontrado');
      }
      preparados[index] = { ...preparados[index], ...data };
      savePreparados(preparados);
      return preparados[index];
    } catch (error) {
      throw new Error('Error al actualizar preparado: ' + error.message);
    }
  },

  // Eliminar un preparado
  delete: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const preparados = getPreparados();
      const filteredPreparados = preparados.filter(p => p.id !== id);
      if (filteredPreparados.length === preparados.length) {
        throw new Error('Preparado no encontrado');
      }
      savePreparados(filteredPreparados);
      return { message: 'Preparado eliminado exitosamente' };
    } catch (error) {
      throw new Error('Error al eliminar preparado: ' + error.message);
    }
  }
}; 