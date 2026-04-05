import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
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
              {['Introduction', 'Information We Collect', 'How We Use Info', 'Data Security', 'Cookies Policy', 'Contact Us'].map((link, i) => (
                <a key={i} href={`#sec-${i}`} className="text-sm text-brand-muted hover:text-brand-black transition-colors">
                  {link}
                </a>
              ))}
            </div>
            
            <div className="mt-12 pt-8 border-t border-brand-border">
              <h3 className="text-sm font-medium text-brand-black mb-4 uppercase tracking-wide">Legal</h3>
              <div className="flex flex-col gap-3">
                <Link to="/terms" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Terms of Service</Link>
                <Link to="/refund" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Refund Policy</Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT (col-span-3) ── */}
        <div className="col-span-1 md:col-span-3">
          <h1 className="font-display text-4xl font-bold mb-2 text-brand-black">Privacy Policy</h1>
          <p className="text-sm text-brand-muted mb-12">Last updated: April 1, 2024</p>
          
          <div className="prose prose-sm max-w-none text-brand-black">
            <div id="sec-0">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-6">Introduction</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                TravelEase ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
              </p>
            </div>

            <div id="sec-1">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Information We Collect</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
                <br/><br/>
                • <strong>Identity Data</strong> includes first name, last name, username or similar identifier, title, date of birth, and gender. <br/>
                • <strong>Contact Data</strong> includes billing address, delivery address, email address, and telephone numbers.<br/>
                • <strong>Financial Data</strong> includes bank account and payment card details (processed securely via our certified payment partners).<br/>
                • <strong>Transaction Data</strong> includes details about payments to and from you and other details of products and services you have purchased from us.
              </p>
            </div>

            <div id="sec-2">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">How We Use Your Personal Data</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                <br/><br/>
                • Where we need to perform the contract we are about to enter into or have entered into with you (e.g., booking your flight).<br/>
                • Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.<br/>
                • Where we need to comply with a legal obligation.
              </p>
            </div>

            <div id="sec-3">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Data Security</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know.
              </p>
            </div>
            
            <div id="sec-4">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Cookies Policy</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.
              </p>
            </div>
            
            <div id="sec-5">
              <h2 className="font-body text-xl font-semibold text-brand-black mb-4 mt-10">Contact Us</h2>
              <p className="text-brand-muted text-base leading-loose mb-4">
                If you have any questions about this privacy policy or our privacy practices, please contact our Data Privacy Manager at <strong>privacy@travelease.com</strong>.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;
