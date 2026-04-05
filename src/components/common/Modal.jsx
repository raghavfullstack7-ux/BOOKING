import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div 
        className={`bg-white rounded-2xl shadow-modal w-full ${maxWidth} p-8 relative`}
        style={{ animation: 'fadeUp 200ms ease forwards' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-bold text-brand-black">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-brand-soft transition-colors cursor-pointer"
          >
            <X size={20} className="text-brand-black" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto pr-2 scrollbar-hide">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
