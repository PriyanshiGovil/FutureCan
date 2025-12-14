import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';

/**
 * Creates a notification for a specific user.
 * @param {string} userId - The ID of the user to notify.
 * @param {object} notificationData - The data for the notification.
 * @param {string} notificationData.type - 'reward', 'offer', 'info', etc.
 * @param {string} notificationData.title - The title of the notification.
 * @param {string} notificationData.message - The main content of the notification.
 */
export const createNotification = async (userId, notificationData) => {
  if (!userId) {
    console.error("User ID is required to create a notification.");
    return;
  }
  
  try {
    const notificationsRef = collection(db, 'users', userId, 'notifications');
    await addDoc(notificationsRef, {
      ...notificationData,
      isRead: false, // All new notifications are unread
      timestamp: serverTimestamp(),
    });
    console.log("Notification created successfully!");
  } catch (error) {
    console.error("Error creating notification:", error);
  }
};