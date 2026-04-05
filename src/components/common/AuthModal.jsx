import { useEffect } from 'react';
import { useUI } from '../../context/UIContext';
import LoginModalContent from '../../pages/auth/LoginModalContent';
import RegisterModalContent from '../../pages/auth/RegisterModalContent';
import { X } from 'lucide-react';

export default function AuthModal() {
  const { modal, closeModal } = useUI();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [closeModal]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (modal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [modal]);

  if (!modal) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop with blur - blurred background content */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        onClick={closeModal}
      />
      {/* Modal card */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative border border-gray-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 bg-transparent border-none cursor-pointer p-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X size={20} />
        </button>
        {modal === 'login' ? <LoginModalContent /> : <RegisterModalContent />}
      </div>
    </div>
  );
}
