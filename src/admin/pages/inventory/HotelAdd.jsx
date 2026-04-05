import React, { useState } from 'react';
import { ArrowLeft, Upload, X, MapPin, IndianRupee, Image as ImageIcon, Plus, Trash2 } from 'lucide-react';

const HotelAdd = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    address: '',
    contact: '',
    email: '',
    website: '',
    rating: '',
    amenities: [],
    images: [],
    rooms: [{ type: '', capacity: '', price: '', quantity: '' }],
  });

  const amenityOptions = ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant', 'Parking', 'AC', 'Room Service', 'Bar', 'Fitness Center', 'Airport Shuttle', 'Pet Friendly'];

  const handleAmenityToggle = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleRoomChange = (index, field, value) => {
    const newRooms = [...formData.rooms];
    newRooms[index][field] = value;
    setFormData(prev => ({ ...prev, rooms: newRooms }));
  };

  const addRoom = () => {
    setFormData(prev => ({
      ...prev,
      rooms: [...prev.rooms, { type: '', capacity: '', price: '', quantity: '' }]
    }));
  };

  const removeRoom = (index) => {
    setFormData(prev => ({
      ...prev,
      rooms: prev.rooms.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <a href="/admin/hotels" className="p-2 hover:bg-brand-soft rounded-lg transition-colors">
          <ArrowLeft size={20} className="text-brand-black" />
        </a>
        <h2 className="font-display text-2xl font-bold text-brand-black">Add New Hotel</h2>
      </div>

      <form className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-display text-lg font-bold text-brand-black mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-brand-black mb-1.5">Hotel Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                placeholder="Enter hotel name"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-brand-black mb-1.5">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 resize-none"
                placeholder="Describe the hotel..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-black mb-1.5">Location *</label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                  placeholder="City"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-black mb-1.5">Rating</label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={formData.rating}
                onChange={(e) => setFormData(prev => ({ ...prev, rating: e.target.value }))}
                className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                placeholder="4.5"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-brand-black mb-1.5">Address *</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                placeholder="Full address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-black mb-1.5">Phone</label>
              <input
                type="tel"
                value={formData.contact}
                onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
                className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                placeholder="+91 xxx xxx xxxx"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-black mb-1.5">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                placeholder="hotel@example.com"
              />
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-display text-lg font-bold text-brand-black mb-4">Amenities</h3>
          <div className="flex flex-wrap gap-2">
            {amenityOptions.map(amenity => (
              <button
                key={amenity}
                type="button"
                onClick={() => handleAmenityToggle(amenity)}
                className={`px-4 py-2 rounded-pill text-sm font-medium transition-colors ${
                  formData.amenities.includes(amenity)
                    ? 'bg-brand-black text-white'
                    : 'border border-brand-border text-brand-muted hover:bg-brand-soft'
                }`}
              >
                {amenity}
              </button>
            ))}
          </div>
        </div>

        {/* Room Types */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-brand-black">Room Types</h3>
            <button
              type="button"
              onClick={addRoom}
              className="flex items-center gap-2 px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors"
            >
              <Plus size={16} />
              Add Room Type
            </button>
          </div>
          <div className="space-y-4">
            {formData.rooms.map((room, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 border border-brand-border rounded-lg">
                <div>
                  <label className="block text-xs text-brand-muted mb-1">Room Type</label>
                  <input
                    type="text"
                    value={room.type}
                    onChange={(e) => handleRoomChange(index, 'type', e.target.value)}
                    className="w-full px-3 py-2 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                    placeholder="Deluxe"
                  />
                </div>
                <div>
                  <label className="block text-xs text-brand-muted mb-1">Capacity</label>
                  <input
                    type="number"
                    value={room.capacity}
                    onChange={(e) => handleRoomChange(index, 'capacity', e.target.value)}
                    className="w-full px-3 py-2 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                    placeholder="2"
                  />
                </div>
                <div>
                  <label className="block text-xs text-brand-muted mb-1">Price/night</label>
                  <div className="relative">
                    <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
                    <input
                      type="number"
                      value={room.price}
                      onChange={(e) => handleRoomChange(index, 'price', e.target.value)}
                      className="w-full pl-8 pr-3 py-2 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                      placeholder="5000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-brand-muted mb-1">Quantity</label>
                  <input
                    type="number"
                    value={room.quantity}
                    onChange={(e) => handleRoomChange(index, 'quantity', e.target.value)}
                    className="w-full px-3 py-2 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
                    placeholder="10"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => removeRoom(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-display text-lg font-bold text-brand-black mb-4">Images</h3>
          <div className="border-2 border-dashed border-brand-border rounded-xl p-8 text-center hover:border-brand-muted transition-colors cursor-pointer">
            <ImageIcon size={32} className="mx-auto text-brand-muted mb-2" />
            <p className="text-sm text-brand-muted mb-1">Drag and drop images here, or click to browse</p>
            <p className="text-xs text-brand-light">PNG, JPG up to 5MB each</p>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <a href="/admin/hotels" className="px-6 py-2.5 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">
            Cancel
          </a>
          <button type="submit" className="px-6 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
            Add Hotel
          </button>
        </div>
      </form>
    </div>
  );
};

export default HotelAdd;
