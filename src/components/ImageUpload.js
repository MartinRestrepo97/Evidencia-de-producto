import React, { useState, useRef } from 'react';
import './ImageUpload.css';

/**
 * Componente para carga y visualización de imágenes
 * @param {Object} props - Propiedades del componente
 * @param {string} props.value - Valor actual de la imagen (base64)
 * @param {Function} props.onChange - Función para manejar cambios
 * @param {string} props.label - Etiqueta del campo
 * @param {string} props.placeholder - Texto de placeholder
 * @param {boolean} props.required - Si el campo es requerido
 * @param {string} props.error - Mensaje de error
 */
const ImageUpload = ({ 
  value, 
  onChange, 
  label = "Imagen", 
  placeholder = "Seleccionar imagen...",
  required = false,
  error = null 
}) => {
  const [preview, setPreview] = useState(value || null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  /**
   * Convierte un archivo a base64
   * @param {File} file - Archivo a convertir
   * @returns {Promise<string>} Promise con el base64
   */
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  /**
   * Maneja la selección de archivo
   * @param {Event} event - Evento del input
   */
  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        // Validar tipo de archivo
        if (!file.type.startsWith('image/')) {
          alert('Por favor selecciona un archivo de imagen válido.');
          return;
        }

        // Validar tamaño (máximo 5MB)
        if (file.size > 5 * 1024 * 1024) {
          alert('La imagen debe ser menor a 5MB.');
          return;
        }

        const base64 = await fileToBase64(file);
        setPreview(base64);
        onChange(base64);
      } catch (error) {
        console.error('Error al procesar imagen:', error);
        alert('Error al procesar la imagen. Intenta con otra imagen.');
      }
    }
  };

  /**
   * Maneja el drag and drop
   * @param {DragEvent} event - Evento de drag
   */
  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  /**
   * Maneja el drop de archivos
   * @param {DragEvent} event - Evento de drop
   */
  const handleDrop = async (event) => {
    event.preventDefault();
    setIsDragOver(false);

    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        try {
          const base64 = await fileToBase64(file);
          setPreview(base64);
          onChange(base64);
        } catch (error) {
          console.error('Error al procesar imagen:', error);
        }
      }
    }
  };

  /**
   * Maneja el drag leave
   * @param {DragEvent} event - Evento de drag leave
   */
  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragOver(false);
  };

  /**
   * Elimina la imagen actual
   */
  const handleRemoveImage = () => {
    setPreview(null);
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Abre el selector de archivos
   */
  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="image-upload-container">
      <label className="form-label fw-bold">
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      
      <div 
        className={`image-upload-area ${isDragOver ? 'drag-over' : ''} ${error ? 'is-invalid' : ''}`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
      >
        {preview ? (
          <div className="image-preview-container">
            <img 
              src={preview} 
              alt="Preview" 
              className="image-preview"
            />
            <div className="image-overlay">
              <button 
                type="button" 
                className="btn btn-sm btn-danger"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveImage();
                }}
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          </div>
        ) : (
          <div className="upload-placeholder">
            <i className="fas fa-cloud-upload-alt display-4 text-muted"></i>
            <p className="text-muted mt-2 mb-0">
              {placeholder}
            </p>
            <small className="text-muted">
              Arrastra una imagen aquí o haz clic para seleccionar
            </small>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="d-none"
      />

      {error && (
        <div className="invalid-feedback d-block">
          {error}
        </div>
      )}

      <small className="form-text text-muted">
        Formatos soportados: JPG, PNG, GIF. Tamaño máximo: 5MB
      </small>
    </div>
  );
};

export default ImageUpload; 