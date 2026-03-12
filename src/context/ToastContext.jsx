/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const DEFAULT_DURATION_MS = 4200;
const ToastContext = createContext(null);

const makeToastId = () => `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const normalizeDuration = (value) => {
  const parsed = Number.parseInt(`${value ?? ''}`, 10);
  return Number.isInteger(parsed) ? Math.max(1200, parsed) : DEFAULT_DURATION_MS;
};

const TOAST_ICON = {
  success: '\u2713',
  error: '!',
  info: 'i'
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const dismissToast = useCallback((toastId) => {
    const timer = timersRef.current.get(toastId);
    if (timer) {
      window.clearTimeout(timer);
      timersRef.current.delete(toastId);
    }
    setToasts((prev) => prev.filter((toast) => toast.id !== toastId));
  }, []);

  const notify = useCallback(
    ({ type = 'info', message, duration } = {}) => {
      const normalizedMessage = typeof message === 'string' ? message.trim() : '';
      if (!normalizedMessage) return '';

      const toastId = makeToastId();
      const normalizedType = ['success', 'error', 'info'].includes(type) ? type : 'info';
      const toast = {
        id: toastId,
        type: normalizedType,
        message: normalizedMessage
      };

      setToasts((prev) => [...prev, toast]);

      const timer = window.setTimeout(() => {
        dismissToast(toastId);
      }, normalizeDuration(duration));
      timersRef.current.set(toastId, timer);

      return toastId;
    },
    [dismissToast]
  );

  useEffect(
    () => () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current.clear();
    },
    []
  );

  const value = useMemo(
    () => ({
      notify,
      notifySuccess: (message, duration) => notify({ type: 'success', message, duration }),
      notifyError: (message, duration) => notify({ type: 'error', message, duration }),
      notifyInfo: (message, duration) => notify({ type: 'info', message, duration }),
      dismissToast
    }),
    [dismissToast, notify]
  );

  const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';

  return (
    <ToastContext.Provider value={value}>
      {children}

      <aside className={`toast-stack ${isRtl ? 'toast-stack--rtl' : ''}`} aria-live="polite" aria-atomic="true">
        {toasts.map((toast) => (
          <article key={toast.id} className={`toast toast--${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'}>
            <span className="toast__icon" aria-hidden="true">
              {TOAST_ICON[toast.type] ?? TOAST_ICON.info}
            </span>
            <p>{toast.message}</p>
            <button
              className="toast__close"
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label={isRtl ? 'إغلاق الإشعار' : 'Dismiss notification'}
            >
              {'\u00d7'}
            </button>
          </article>
        ))}
      </aside>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside ToastProvider.');
  }
  return context;
};
