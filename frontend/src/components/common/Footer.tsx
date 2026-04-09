import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#1E1E1E] text-white mt-0">

      {/* Top accent line */}
      <div className="h-[3px] bg-gradient-to-r from-transparent via-[#FF8C00] to-transparent" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="text-2xl font-black uppercase tracking-widest">
                PRO<span className="text-[#FF8C00]">WELDERS</span>
              </span>
              <div className="h-[2px] w-12 bg-[#FF8C00] mt-3 mb-4" />
              <p className="text-gray-400 text-sm leading-relaxed">
                Connecting clients with elite welding and fabrication professionals.
                Verified experts in TIG, MIG, structural & custom metalwork.
              </p>
            </div>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {[
                {
                  label: 'Facebook',
                  href: '#',
                  path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
                },
                {
                  label: 'Instagram',
                  href: '#',
                  path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 20.5h11a3 3 0 003-3v-11a3 3 0 00-3-3h-11a3 3 0 00-3 3v11a3 3 0 003 3z',
                },
                {
                  label: 'LinkedIn',
                  href: '#',
                  path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z',
                },
                {
                  label: 'Twitter / X',
                  href: '#',
                  path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
                },
              ].map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-md bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-gray-400 hover:text-[#FF8C00] hover:border-[#FF8C00]/50 hover:bg-[#FF8C00]/10 transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#FF8C00]" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Find a Welder', to: '/' },
                { label: 'Post a Project', to: '/register' },
                { label: 'Become a Welder', to: '/register' },
                { label: 'How It Works', to: '/' },
                { label: 'Pricing', to: '/' },
                { label: 'Blog', to: '/' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-gray-400 text-sm hover:text-[#FF8C00] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="inline-block w-0 group-hover:w-3 h-[1px] bg-[#FF8C00] transition-all duration-300" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#FF8C00]" />
              Services
            </h4>
            <ul className="space-y-3">
              {[
                'TIG Welding',
                'MIG Welding',
                'Stick Welding',
                'Structural Welding',
                'Pipe Welding',
                'Aluminum Welding',
                'Stainless Steel',
                'Artistic Welding',
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/"
                    className="text-gray-400 text-sm hover:text-[#FF8C00] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="inline-block w-0 group-hover:w-3 h-[1px] bg-[#FF8C00] transition-all duration-300" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#FF8C00]" />
              Contact Us
            </h4>
            <ul className="space-y-5">

              {/* Phone */}
              <li>
                <a
                  href="tel:+237672492403"
                  className="flex items-start gap-3 group"
                >
                  <span className="flex-shrink-0 w-9 h-9 rounded-md bg-[#FF8C00]/10 border border-[#FF8C00]/20 flex items-center justify-center group-hover:bg-[#FF8C00]/20 transition-colors">
                    <svg className="w-4 h-4 text-[#FF8C00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Phone</p>
                    <p className="text-white text-sm font-semibold group-hover:text-[#FF8C00] transition-colors">+237 672 492 403</p>
                  </div>
                </a>
              </li>

              {/* Email */}
              <li>
                <a
                  href="mailto:contact@prowelders.com"
                  className="flex items-start gap-3 group"
                >
                  <span className="flex-shrink-0 w-9 h-9 rounded-md bg-[#FF8C00]/10 border border-[#FF8C00]/20 flex items-center justify-center group-hover:bg-[#FF8C00]/20 transition-colors">
                    <svg className="w-4 h-4 text-[#FF8C00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Email</p>
                    <p className="text-white text-sm font-semibold group-hover:text-[#FF8C00] transition-colors">contact@prowelders.com</p>
                  </div>
                </a>
              </li>

              {/* Location */}
              <li>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-9 h-9 rounded-md bg-[#FF8C00]/10 border border-[#FF8C00]/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#FF8C00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Location</p>
                    <p className="text-white text-sm font-semibold">Cameroon, Central Africa</p>
                  </div>
                </div>
              </li>

            </ul>

            {/* Newsletter mini-signup */}
            <div className="mt-8">
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Stay Updated</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email..."
                  className="flex-1 bg-[#1A1A1A] border border-[#2A2A2A] text-white text-sm px-4 py-2.5 rounded-l-md focus:outline-none focus:border-[#FF8C00] placeholder-gray-600 transition-colors"
                />
                <button className="bg-[#FF8C00] hover:bg-[#E67E00] text-black font-bold text-xs px-4 py-2.5 rounded-r-md transition-colors flex-shrink-0">
                  ➤
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © {currentYear} <span className="text-gray-400 font-semibold">ProWelders</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Support'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-600 text-xs hover:text-[#FF8C00] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-gray-600 text-xs">All systems operational</span>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
