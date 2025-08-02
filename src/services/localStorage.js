/**
 * Servicio para manejo de almacenamiento local
 * Proporciona funciones para persistir datos en localStorage
 */

// Claves para localStorage
const STORAGE_KEYS = {
  AGRICULTORES: 'amca_agricultores',
  FINCAS: 'amca_fincas',
  ANIMALES: 'amca_animales',
  VEGETALES: 'amca_vegetales',
  PREPARADOS: 'amca_preparados',
  SETTINGS: 'amca_settings'
};

/**
 * Obtiene datos del localStorage
 * @param {string} key - Clave del almacenamiento
 * @param {any} defaultValue - Valor por defecto si no existe
 * @returns {any} Datos almacenados o valor por defecto
 */
export const getFromStorage = (key, defaultValue = []) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error al obtener datos de localStorage (${key}):`, error);
    return defaultValue;
  }
};

/**
 * Guarda datos en localStorage
 * @param {string} key - Clave del almacenamiento
 * @param {any} data - Datos a guardar
 */
export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error al guardar datos en localStorage (${key}):`, error);
  }
};

/**
 * Elimina datos del localStorage
 * @param {string} key - Clave del almacenamiento
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error al eliminar datos de localStorage (${key}):`, error);
  }
};

/**
 * Limpia todo el almacenamiento de la aplicación
 */
export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Error al limpiar localStorage:', error);
  }
};

/**
 * Obtiene todos los agricultores del almacenamiento
 * @returns {Array} Lista de agricultores
 */
export const getAgricultores = () => {
  return getFromStorage(STORAGE_KEYS.AGRICULTORES, []);
};

/**
 * Guarda agricultores en el almacenamiento
 * @param {Array} agricultores - Lista de agricultores
 */
export const saveAgricultores = (agricultores) => {
  saveToStorage(STORAGE_KEYS.AGRICULTORES, agricultores);
};

/**
 * Obtiene todas las fincas del almacenamiento
 * @returns {Array} Lista de fincas
 */
export const getFincas = () => {
  return getFromStorage(STORAGE_KEYS.FINCAS, []);
};

/**
 * Guarda fincas en el almacenamiento
 * @param {Array} fincas - Lista de fincas
 */
export const saveFincas = (fincas) => {
  saveToStorage(STORAGE_KEYS.FINCAS, fincas);
};

/**
 * Obtiene todos los animales del almacenamiento
 * @returns {Array} Lista de animales
 */
export const getAnimales = () => {
  return getFromStorage(STORAGE_KEYS.ANIMALES, []);
};

/**
 * Guarda animales en el almacenamiento
 * @param {Array} animales - Lista de animales
 */
export const saveAnimales = (animales) => {
  saveToStorage(STORAGE_KEYS.ANIMALES, animales);
};

/**
 * Obtiene todos los vegetales del almacenamiento
 * @returns {Array} Lista de vegetales
 */
export const getVegetales = () => {
  return getFromStorage(STORAGE_KEYS.VEGETALES, []);
};

/**
 * Guarda vegetales en el almacenamiento
 * @param {Array} vegetales - Lista de vegetales
 */
export const saveVegetales = (vegetales) => {
  saveToStorage(STORAGE_KEYS.VEGETALES, vegetales);
};

/**
 * Obtiene todos los preparados del almacenamiento
 * @returns {Array} Lista de preparados
 */
export const getPreparados = () => {
  return getFromStorage(STORAGE_KEYS.PREPARADOS, []);
};

/**
 * Guarda preparados en el almacenamiento
 * @param {Array} preparados - Lista de preparados
 */
export const savePreparados = (preparados) => {
  saveToStorage(STORAGE_KEYS.PREPARADOS, preparados);
};

/**
 * Genera un ID único para nuevos registros
 * @returns {number} ID único
 */
export const generateId = () => {
  return Date.now() + Math.random();
};

/**
 * Inicializa datos de ejemplo si el almacenamiento está vacío
 */
export const initializeSampleData = () => {
  const agricultores = getAgricultores();
  const fincas = getFincas();
  const animales = getAnimales();
  const vegetales = getVegetales();
  const preparados = getPreparados();

  // Datos de ejemplo para agricultores
  if (agricultores.length === 0) {
    const sampleAgricultores = [
      {
        id: generateId(),
        nombres: 'Juan Carlos',
        apellidos: 'González Pérez',
        telefono: '3001234567',
        documento: '12345678',
        email: 'juan.gonzalez@email.com',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      },
      {
        id: generateId(),
        nombres: 'María Elena',
        apellidos: 'Rodríguez López',
        telefono: '3109876543',
        documento: '87654321',
        email: 'maria.rodriguez@email.com',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      }
    ];
    saveAgricultores(sampleAgricultores);
  }

  // Datos de ejemplo para fincas
  if (fincas.length === 0) {
    const sampleFincas = [
      {
        id: generateId(),
        nombre: 'Finca El Paraíso',
        ubicacion: 'Vereda La Esperanza, Municipio de Cali',
        area: 150.5,
        propietario: 'Juan Carlos González Pérez',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaRegistro: new Date().toISOString(),
        estado: 'activa'
      },
      {
        id: generateId(),
        nombre: 'Finca Los Pinos',
        ubicacion: 'Vereda San José, Municipio de Palmira',
        area: 89.2,
        propietario: 'María Elena Rodríguez López',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaRegistro: new Date().toISOString(),
        estado: 'activa'
      }
    ];
    saveFincas(sampleFincas);
  }

  // Datos de ejemplo para animales
  if (animales.length === 0) {
    const sampleAnimales = [
      {
        id: generateId(),
        especie: 'Bovino',
        raza: 'Holstein',
        cantidad: 25,
        finca: 'Finca El Paraíso',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      },
      {
        id: generateId(),
        especie: 'Porcino',
        raza: 'Landrace',
        cantidad: 15,
        finca: 'Finca Los Pinos',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
      }
    ];
    saveAnimales(sampleAnimales);
  }

  // Datos de ejemplo para vegetales
  if (vegetales.length === 0) {
    const sampleVegetales = [
      {
        id: generateId(),
        especie: 'Maíz',
        variedad: 'Híbrido',
        areaCultivada: 45.5,
        finca: 'Finca El Paraíso',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaSiembra: new Date().toISOString(),
        estado: 'en crecimiento'
      },
      {
        id: generateId(),
        especie: 'Frijol',
        variedad: 'Cargamanto',
        areaCultivada: 12.8,
        finca: 'Finca Los Pinos',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaSiembra: new Date().toISOString(),
        estado: 'en crecimiento'
      }
    ];
    saveVegetales(sampleVegetales);
  }

  // Datos de ejemplo para preparados
  if (preparados.length === 0) {
    const samplePreparados = [
      {
        id: generateId(),
        nombre: 'Queso Campesino',
        descripcion: 'Queso fresco elaborado con leche de vaca',
        ingredientes: 'Leche, cuajo, sal',
        finca: 'Finca El Paraíso',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaElaboracion: new Date().toISOString(),
        estado: 'disponible'
      },
      {
        id: generateId(),
        nombre: 'Mermelada de Mora',
        descripcion: 'Mermelada artesanal de mora silvestre',
        ingredientes: 'Mora, azúcar, pectina',
        finca: 'Finca Los Pinos',
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0NDQ0NDQyIvPgo8cmVjdCB4PSI2MCIgeT0iMTIwIiB3aWR0aD0iODAiIGhlaWdodD0iNjAiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        fechaElaboracion: new Date().toISOString(),
        estado: 'disponible'
      }
    ];
    savePreparados(samplePreparados);
  }
}; 