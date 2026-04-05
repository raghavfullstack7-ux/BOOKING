import React from 'react';
import Modal from '../common/Modal';

const SeatMealModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Select Seats & Meals" maxWidth="max-w-2xl">
      <div className="space-y-6">
        <div>
          <h4 className="font-bold text-brand-black mb-3">Seat Layout</h4>
          <div className="bg-brand-soft rounded-xl p-8 flex items-center justify-center border border-brand-border">
            <div className="text-center">
              <span className="text-4xl block mb-2">💺</span>
              <p className="text-sm text-brand-muted">Interactive seat map will load post-booking.</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-brand-black mb-3">Pre-book Meals</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-brand-border rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-brand-black transition-colors">
              <div>
                <h5 className="font-medium text-sm text-brand-black">Veg Sandwich Combo</h5>
                <p className="text-xs text-brand-muted">Includes beverage</p>
              </div>
              <span className="font-bold text-sm">₹250</span>
            </div>
            <div className="border border-brand-border rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-brand-black transition-colors">
              <div>
                <h5 className="font-medium text-sm text-brand-black">Chicken Biryani</h5>
                <p className="text-xs text-brand-muted">Hot meal</p>
              </div>
              <span className="font-bold text-sm">₹450</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default SeatMealModal;
