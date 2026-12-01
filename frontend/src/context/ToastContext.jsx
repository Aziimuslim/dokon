import { createContext, useCallback, useContext, useState } from 'react';

const ToastCtx = createContext(() => {});

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((text, type = 'success') => {
    const id = Math.random();
    setToasts((list) => [...list.slice(-2), { id, text, type }]);
    setTimeout(() => setToasts((list) => list.filter((x) => x.id !== id)), 2800);
  }, []);
  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[100] flex flex-col items-center gap-2 px-4 md:bottom-6">
        {toasts.map((item) => (
          <div key={item.id} role="status"
            className={`pointer-events-auto flex max-w-md items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${item.type === 'error' ? 'bg-red-600' : 'bg-gray-900'}`}>
            <span>{item.type === 'error' ? '⚠️' : '✅'}</span>{item.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => useContext(ToastCtx);
