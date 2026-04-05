import React from 'react';
import Modal from '../common/Modal';

const BaggageModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Baggage Policy" maxWidth="max-w-xl">
      <div className="space-y-6">
        <div>
          <h3 className="font-body text-brand-black font-bold mb-2">Cabin Baggage</h3>
          <p className="text-sm text-brand-muted leading-relaxed">
            Usually 1 piece per passenger, up to 7 kg. Dimensions should not exceed 115 cms (L+W+H).
          </p>
        </div>
        <div>
          <h3 className="font-body text-brand-black font-bold mb-2">Check-in Baggage</h3>
          <p className="text-sm text-brand-muted leading-relaxed">
            Usually 15 kg per passenger for domestic flights in Economy. Excess baggage charges apply if the weight exceeds the limit.
          </p>
        </div>
        <div className="bg-brand-soft rounded-lg p-4 mt-6 border border-brand-border">
          <p className="text-xs text-brand-muted">
            Note: Policies vary significantly based on the airline and the specific fare class booked. Always check final restrictions on your ticket.
          </p>
        </div>
        <button 
          onClick={onClose} 
          className="bg-brand-black text-white px-6 py-3 rounded-pill text-sm font-medium w-full mt-4 hover:opacity-90 transition-opacity"
        >
          Understood
        </button>
      </div>
    </Modal>
  );
};

export default BaggageModal;
