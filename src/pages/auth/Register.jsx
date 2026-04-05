import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import RegisterModalContent from './RegisterModalContent';

const Register = () => {
  const navigate = useNavigate();
  const { openModal } = useUI();

  useEffect(() => {
    openModal('register');
    const timer = setTimeout(() => navigate('/'), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-soft">
      <div className="bg-white rounded-2xl shadow-modal p-8 w-full max-w-md">
        <RegisterModalContent />
      </div>
    </div>
  );
};

export default Register;
