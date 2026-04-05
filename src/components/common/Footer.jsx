import { Link } from 'react-router-dom'
import Logo from './Logo'
import { Sun, Globe, MessageSquare, Mail, Link as LinkIcon } from 'lucide-react'

const cols = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Careers', to: '/careers' },
      { label: 'Privacy Policy', to: '/privacy' },
    ],
  },
  {
    title: 'Travel Guides',
    links: [
      { label: 'Popular Destinations', to: '/packages' },
      { label: 'Vacation Packages', to: '/packages' },
      { label: 'Hotel Deals', to: '/hotels' },
      { label: 'Refund Policy', to: '/refund-policy' },
    ],
  },
  {
    title: 'Latest Blogs',
    links: [
      { label: 'Top 10 Beaches in India', to: '/blog' },
      { label: 'Solo Travel Guide 2026', to: '/blog' },
      { label: 'Hidden Gems of Bali', to: '/blog' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
]

const socials = [
  { icon: Globe,         href: '#', label: 'Website' },
  { icon: MessageSquare, href: '#', label: 'Chat' },
  { icon: Mail,          href: '#', label: 'Email' },
  { icon: LinkIcon,      href: '#', label: 'Connect' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1a1a1a' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Logo size="footer" asLink={false} variant="white" />
            <p className="text-sm text-white/55 leading-relaxed max-w-xs font-sans">
              The smarter way to search, compare, and book travel — all in one place.
            </p>
            {/* Social */}
            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-150"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {cols.map(({ title, links }) => (
            <div key={title}>
              <h3 className="font-condensed font-bold text-xs uppercase tracking-widest text-gray-500 mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="font-sans text-sm text-gray-500 normal-case hover:text-gray-300"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/30 text-xs">
          <span className="font-sans text-xs text-gray-600 normal-case">© {new Date().getFullYear()} TravelEase, Inc. All rights reserved.</span>
          <span className="font-sans text-xs text-gray-600 normal-case">Crafted with care for every journey.</span>
        </div>
      </div>
    </footer>
  )
}
