import Notification from '../models/Notification.js';
export const notify = (user, title, message, type = 'info', link = '') =>
  Notification.create({ user, title, message, type, link }).catch((error) => console.error('Notification error:', error.message));
