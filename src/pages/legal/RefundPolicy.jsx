import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const RefundPolicy = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-24 grid md:grid-cols-4 gap-12 fade-up">
        
        {/* ── LEFT col (sticky TOC) ── */}
        <div className="col-span-1 border-r border-brand-border pr-6 hidden md:block">
          <div className="sticky top-32 self-start">
            <h3 className="text-sm font-medium text-brand-black mb-4 uppercase tracking-wide">Contents</h3>
            <div className="flex flex-col gap-3">
              {['Overview', 'Flight Refunds', 'Hotel Cancellations', 'Processing Time', 'Wallet Refunds'].map((link, i) => (
                <a key={i} href={`#sec-${i}`} className="text-sm text-brand-muted hover:text-brand-black transition-colors">
                  {link}
                </a>
              ))}
            </div>
            
            <div className="mt-12 pt-8 border-t border-brand-border">
              <h3 className="text-sm font-medium text-brand-black mb-4 uppercase tracking-wide">Legal</h3>
              <div className="flex flex-col gap-3">
                <Link to="/privacy" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT (col-span-3) ── */}
        <div className="col-span-1 md:col-span-3">
          <h1 className="font-display text-4xl font-bold mb-2 text-brand-black">Cancellation & Refund Policy</h1>
          <p className="text-sm text-brand-muted mb-12">Last updated: April 1, 2024</p>
          
          <div className="prose prose-sm max-w-none text-brand-black">
            <div id="sec-0">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-6">Overview</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                At TravelEase, we strive for full transparency regarding cancellations and refunds. Due to the nature of the travel industry, refund policies heavily depend on the end service providers (airlines, hotels, bus operators).
              </p>
            </div>

            <div id="sec-1">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Flight Refunds</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                Flight cancellations are subject to the specific airline's fare rules which you accept at the time of booking.
                <br/><br/>
                • <strong>Refundable Fares:</strong> Eligible for refund minus airline cancellation charges and a nominal TravelEase processing fee.<br/>
                • <strong>Non-Refundable Fares:</strong> Only taxes may be refunded, if applicable.<br/>
                • <strong>No-Shows:</strong> Typically result in 100% loss of ticket value.
              </p>
            </div>

            <div id="sec-2">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Hotel Cancellations</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                Hotel bookings can often be cancelled for free up to a certain date. 
                <br/><br/>
                • <strong>Free Cancellation:</strong> Full refund if cancelled before the deadline specified on your booking voucher.<br/>
                • <strong>Non-Refundable:</strong> No refund will be issued, regardless of the cancellation date.<br/>
                • <strong>Partial Refund:</strong> One night's charge may be retained by the property for late cancellations.
              </p>
            </div>

            <div id="sec-3">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Processing Time</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                Once a cancellation is confirmed:
                <br/><br/>
                • We instantly initiate the refund process.<br/>
                • It will reflect in your original payment mode (Credit Card, Debit Card, Net Banking) typically within 5-7 business days, depending on your bank.<br/>
                • UPI refunds are generally faster and reflect within 24-48 hours.
              </p>
            </div>
            
            <div id="sec-4">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Wallet Refunds</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                If you choose to receive your refund in your TravelEase Wallet, it will be credited instantly and can be used immediately for future bookings with no expiry date.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default RefundPolicy;
