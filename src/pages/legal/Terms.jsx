import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Terms = () => {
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
              {['Agreement', 'Service Description', 'User Rules', 'Intellectual Property', 'Limitation of Liability'].map((link, i) => (
                <a key={i} href={`#sec-${i}`} className="text-sm text-brand-muted hover:text-brand-black transition-colors">
                  {link}
                </a>
              ))}
            </div>
            
            <div className="mt-12 pt-8 border-t border-brand-border">
              <h3 className="text-sm font-medium text-brand-black mb-4 uppercase tracking-wide">Legal</h3>
              <div className="flex flex-col gap-3">
                <Link to="/privacy" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Privacy Policy</Link>
                <Link to="/refund" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Refund Policy</Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT (col-span-3) ── */}
        <div className="col-span-1 md:col-span-3">
          <h1 className="font-display text-4xl font-bold mb-2 text-brand-black">Terms of Service</h1>
          <p className="text-sm text-brand-muted mb-12">Last updated: April 1, 2024</p>
          
          <div className="prose prose-sm max-w-none text-brand-black">
            <div id="sec-0">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-6">Agreement to Terms</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and TravelEase ("we," "us" or "our"), concerning your access to and use of our website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.
              </p>
            </div>

            <div id="sec-1">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Service Description</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                TravelEase is an aggregator and provider of travel booking services. We connect you with airlines, hotels, bus operators, and other travel service providers. While we strive to ensure the accuracy of the information presented, all details regarding inventory, pricing, and availability are ultimately controlled by the respective service providers.
              </p>
            </div>

            <div id="sec-2">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">User Representations</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                By using the Site, you represent and warrant that:
                <br/><br/>
                • All registration information you submit will be true, accurate, current, and complete.<br/>
                • You will maintain the accuracy of such information and promptly update it.<br/>
                • You have the legal capacity and you agree to comply with these Terms of Service.<br/>
                • You will not use the Site for any illegal or unauthorized purpose.
              </p>
            </div>

            <div id="sec-3">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Intellectual Property Rights</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us.
              </p>
            </div>

            <div id="sec-4">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Limitation of Liability</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site, even if we have been advised of the possibility of such damages. Our liability for any claim shall not exceed the amount paid by you for the specific service in dispute.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Terms;
