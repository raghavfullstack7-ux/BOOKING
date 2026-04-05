import React from 'react';
import Modal from '../common/Modal';

const CabModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Airport Transfers" maxWidth="max-w-2xl">
      <div className="space-y-4">
        <p className="text-sm text-brand-muted">Pre-book your completely sanitized cab from the airport to your destination.</p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="border border-brand-border rounded-xl p-4 cursor-pointer hover:border-brand-black transition-colors group">
            <h4 className="font-bold text-brand-black mb-1 group-hover:text-brand-black">Sedan</h4>
            <p className="text-xs text-brand-muted mb-3">Dzire, Etios or similar • 4 Seats</p>
            <div className="flex justify-between items-center text-sm">
              <span className="font-bold">₹850</span>
              <span className="text-brand-black underline font-medium">Select</span>
            </div>
          </div>
          
          <div className="border border-brand-border rounded-xl p-4 cursor-pointer hover:border-brand-black transition-colors group">
            <h4 className="font-bold text-brand-black mb-1 group-hover:text-brand-black">SUV</h4>
            <p className="text-xs text-brand-muted mb-3">Innova, Ertiga or similar • 6 Seats</p>
            <div className="flex justify-between items-center text-sm">
              <span className="font-bold">₹1,250</span>
              <span className="text-brand-black underline font-medium">Select</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CabModal;
