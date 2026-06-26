export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: ['Features', 'Pricing', 'Security', 'Roadmap'],
    Company: ['About', 'Blog', 'Careers', 'Contact'],
    Resources: ['Documentation', 'API Docs', 'Community', 'Status'],
  };

  return (
    <footer className="bg-noir text-arctic border-t border-nocturnal/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-forsythia rounded-lg flex items-center justify-center">
                <span className="text-noir font-jetbrains font-bold text-sm">N</span>
              </div>
              <span className="font-jetbrains font-bold">NeuralFlow</span>
            </div>
            <p className="font-inter text-sm text-mint/70">
              AI-powered data automation for modern engineering teams.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-jetbrains text-sm font-bold mb-4 text-forsythia">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-inter text-sm text-mint/70 hover:text-forsythia transition-colors duration-150"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-nocturnal/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-sm text-mint/50">
            © {currentYear} NeuralFlow. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="font-inter text-sm text-mint/50 hover:text-forsythia transition-colors duration-150"
            >
              Privacy
            </a>
            <a
              href="#"
              className="font-inter text-sm text-mint/50 hover:text-forsythia transition-colors duration-150"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
