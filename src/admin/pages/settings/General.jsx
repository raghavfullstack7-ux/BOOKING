import React, { useState } from 'react';
import { Save, Globe, Mail, Phone, MapPin, Building2, Image } from 'lucide-react';

const General = () => {
  const [formData, setFormData] = useState({
    siteName: 'TravelEase',
    siteUrl: 'https://travelease.com',
    supportEmail: 'support@travelease.com',
    supportPhone: '+91 1800 123 4567',
    address: '123 Travel Street, Connaught Place, New Delhi - 110001',
    companyName: 'TravelEase Private Limited',
    logo: null,
    favicon: null,
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Company Info */}
      <div className="bg-white rounded-xl p-6 shadow-card">
        <h3 className="font-display text-lg font-bold text-brand-black mb-4">Company Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-black mb-1.5">Company Name</label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-black mb-1.5">Site Name</label>
            <input
              type="text"
              value={formData.siteName}
              onChange={(e) => handleChange('siteName', e.target.value)}
              className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-brand-black mb-1.5">Address</label>
            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-white rounded-xl p-6 shadow-card">
        <h3 className="font-display text-lg font-bold text-brand-black mb-4">Contact Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-black mb-1.5">Site URL</label>
            <div className="relative">
              <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="url"
                value={formData.siteUrl}
                onChange={(e) => handleChange('siteUrl', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-black mb-1.5">Support Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="email"
                value={formData.supportEmail}
                onChange={(e) => handleChange('supportEmail', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-black mb-1.5">Support Phone</label>
            <div className="relative">
              <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="tel"
                value={formData.supportPhone}
                onChange={(e) => handleChange('supportPhone', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Branding */}
      <div className="bg-white rounded-xl p-6 shadow-card">
        <h3 className="font-display text-lg font-bold text-brand-black mb-4">Branding</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-brand-black mb-1.5">Logo</label>
            <div className="border-2 border-dashed border-brand-border rounded-xl p-6 text-center hover:border-brand-muted transition-colors cursor-pointer">
              <Image size={32} className="mx-auto text-brand-muted mb-2" />
              <p className="text-sm text-brand-muted">Click to upload logo</p>
              <p className="text-xs text-brand-light">PNG, JPG up to 2MB</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-black mb-1.5">Favicon</label>
            <div className="border-2 border-dashed border-brand-border rounded-xl p-6 text-center hover:border-brand-muted transition-colors cursor-pointer">
              <Image size={32} className="mx-auto text-brand-muted mb-2" />
              <p className="text-sm text-brand-muted">Click to upload favicon</p>
              <p className="text-xs text-brand-light">ICO, PNG 32x32px</p>
            </div>
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-6 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
          <Save size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default General;
