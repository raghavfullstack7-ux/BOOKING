import React from 'react';
import Modal from '../common/Modal';

const FlightFareModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Fare Rules" maxWidth="max-w-xl">
      <div className="space-y-4">
        <div className="border border-brand-border rounded-xl p-4">
          <h4 className="font-bold text-brand-black mb-2 text-sm border-b border-brand-border pb-2">Cancellation</h4>
          <div className="flex justify-between items-center text-xs mt-3">
            <span className="text-brand-muted">0-2 hours before departure</span>
            <span className="font-medium text-brand-black">Non-Refundable</span>
          </div>
          <div className="flex justify-between items-center text-xs mt-2">
            <span className="text-brand-muted">2-24 hours before departure</span>
            <span className="font-medium text-brand-black">₹3,500</span>
          </div>
        </div>

        <div className="border border-brand-border rounded-xl p-4">
          <h4 className="font-bold text-brand-black mb-2 text-sm border-b border-brand-border pb-2">Date Change</h4>
          <div className="flex justify-between items-center text-xs mt-3">
            <span className="text-brand-muted">0-2 hours before departure</span>
            <span className="font-medium text-brand-black">Not Permitted</span>
          </div>
          <div className="flex justify-between items-center text-xs mt-2">
            <span className="text-brand-muted">2-24 hours before departure</span>
            <span className="font-medium text-brand-black">₹3,000 + Fare Diff</span>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default FlightFareModal;
