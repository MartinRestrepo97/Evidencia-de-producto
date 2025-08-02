import React from 'react';
import { useAmca } from '../context/AmcaContext';
import './NotificationSystem.css';

/**
 * Sistema de notificaciones para la aplicación AMCA
 * Muestra notificaciones de éxito, error, advertencia e información
 */
const NotificationSystem = () => {
  const { notifications } = useAmca();

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="notification-container">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification notification-${notification.type} fade-in`}
        >
          <div className="notification-icon">
            {notification.type === 'success' && (
              <i className="fas fa-check-circle"></i>
            )}
            {notification.type === 'error' && (
              <i className="fas fa-exclamation-circle"></i>
            )}
            {notification.type === 'warning' && (
              <i className="fas fa-exclamation-triangle"></i>
            )}
            {notification.type === 'info' && (
              <i className="fas fa-info-circle"></i>
            )}
          </div>
          
          <div className="notification-content">
            <div className="notification-message">
              {notification.message}
            </div>
            <div className="notification-timestamp">
              {new Date(notification.timestamp).toLocaleTimeString()}
            </div>
          </div>
          
          <div className="notification-progress">
            <div className="notification-progress-bar"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationSystem; 