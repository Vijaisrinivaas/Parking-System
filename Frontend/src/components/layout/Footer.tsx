import React from 'react';

const Footer: React.FC = () => {
  const columns = [
    {
      title: 'For Drivers',
      links: ['Find Parking', 'Book a Slot', 'Monthly Pass', 'My Bookings', 'Park Pass'],
    },
    {
      title: 'For Owners',
      links: ['List Your Space', 'Partner Portal', 'Pricing Plans', 'POS Software', 'Earnings'],
    },
    {
      title: 'For Business',
      links: ['Corporate Parking', 'Fleet Solutions', 'Campus Management', 'API Access'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Contact', 'Privacy Policy', 'Terms of Service'],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-bold text-lg">V-Accel</span>
                <span className="text-[10px] text-gray-400 font-medium tracking-widest uppercase">Parking Network</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Find parking before you reach your destination. A managed parking network powered by technology across Chennai.
            </p>
            <div className="flex gap-3 mt-6">
              {['twitter', 'linkedin', 'instagram'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-semibold text-gray-300 capitalize">{social[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} V-Accel Parking Network. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>GST compliant</span>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
            <span>Chennai, Tamil Nadu</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;