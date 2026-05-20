import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import './ToastContainer.css';

const ToastContainer = () => {
  const { toasts } = useContext(ShopContext);
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type === 'success' && '✓ '}
          {t.type === 'error'   && '✕ '}
          {t.message}
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
