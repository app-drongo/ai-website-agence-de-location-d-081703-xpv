'use client';

import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'DriveAway Rentals',
  tagline: 'Your Journey Starts Here',
  address: '123 Airport Boulevard, Miami, FL 33142',
  phone: '+1 (555) 123-4567',
  email: 'info@driveawayrentals.com',
  quickLinks: [
    { label: 'Our Fleet', href: '/fleet' },
    { label: 'Locations', href: '/locations' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About Us', href: '/about' },
  ],
  services: [
    { label: 'Airport Pickup', href: '/services/airport' },
    { label: 'Long-term Rentals', href: '/services/longterm' },
    { label: 'Corporate Accounts', href: '/services/corporate' },
    { label: 'Insurance Options', href: '/services/insurance' },
  ],
  support: [
    { label: 'Contact Support', href: '/support' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
  socialLinks: [
    { platform: 'Facebook', href: '/facebook', icon: Facebook },
    { platform: 'Twitter', href: '/twitter', icon: Twitter },
    { platform: 'Instagram', href: '/instagram', icon: Instagram },
    { platform: 'LinkedIn', href: '/linkedin', icon: Linkedin },
  ],
  copyright: '© 2024 DriveAway Rentals. All rights reserved.',
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest deals and travel tips delivered to your inbox.',
  newsletterPlaceholder: 'Enter your email address',
  subscribeText: 'Subscribe',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <footer id="footer" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-primary-foreground/80 mb-4">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80" data-editable="address">
                  {config.address}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80" data-editable="phone">
                  {config.phone}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80" data-editable="email">
                  {config.email}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {config.quickLinks.map((link, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent justify-start"
                    onClick={() => navigate(link.href)}
                  >
                    <span data-editable={`quickLinks.${index}.label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary-foreground">Services</h4>
            <ul className="space-y-2">
              {config.services.map((service, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent justify-start"
                    onClick={() => navigate(service.href)}
                  >
                    <span data-editable={`services.${index}.label`}>{service.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Support */}
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-primary-foreground">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-sm text-primary-foreground/80 mb-4">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="flex-1 px-3 py-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-md text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
                />
                <Button variant="secondary" size="sm">
                  <span data-editable="subscribeText">{config.subscribeText}</span>
                </Button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-primary-foreground">Support</h4>
              <ul className="space-y-2">
                {config.support.map((item, index) => (
                  <li key={index}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent justify-start"
                      onClick={() => navigate(item.href)}
                    >
                      <span data-editable={`support.${index}.label`}>{item.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/80">
              <span data-editable="copyright">{config.copyright}</span>
            </p>

            <div className="flex items-center gap-4">
              {config.socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                    onClick={() => navigate(social.href)}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="sr-only">{social.platform}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { DEFAULT_FOOTER };
