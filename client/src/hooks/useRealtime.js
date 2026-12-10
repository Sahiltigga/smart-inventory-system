import { useEffect } from 'react';
import socketService from '../services/socketService';

/**
 * Hook for subscribing to real-time events (prepared for Socket.IO)
 * @param {string} eventName
 * @param {Function} handler
 */
export const useRealtime = (eventName, handler) => {
  useEffect(() => {
    socketService.connect();
    const unsubscribe = socketService.subscribe(eventName, handler);
    return () => {
      unsubscribe();
    };
  }, [eventName, handler]);
};

export default useRealtime;
