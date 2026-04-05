import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import LoginModalContent from './LoginModalContent';

const Login = () => {
  const navigate = useNavigate();
  const { openModal } = useUI();

  useEffect(() => {
    // If opened as a page (direct navigation), show as modal
    openModal('login');
    // Redirect to home after a tick (modal handles the UI)
    const timer = setTimeout(() => navigate('/'), 100);
    return () => clearTimeout(timer);
  }, []);

  // Fallback - should rarely be seen
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-soft">
      <div className="bg-white rounded-2xl shadow-modal p-8 w-full max-w-md">
        <LoginModalContent />
      </div>
    </div>
  );
};

export default Login;
