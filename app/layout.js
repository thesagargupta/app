import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'PD GUPTA & CO - Chartered Accountants in Nehru Place, Delhi | CA Firm',
  description: 'Professional Chartered Accountant firm in Nehru Place, Delhi. Expert services in ITR filing, GST, tax planning, audit, and compliance. 4.9★ rated with 108+ reviews. Call +91 73030 82229',
  keywords: 'CA in Nehru Place, Chartered Accountant Delhi, ITR filing, GST registration, tax planning, company incorporation, audit services, PD Gupta & CO',
  openGraph: {
    title: 'PD GUPTA & CO - Chartered Accountants in Nehru Place, Delhi',
    description: 'Professional CA services: ITR, GST, Tax Planning, Audit & Compliance. Rated 4.9/5 by 108+ clients.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://pdgupta.com',
    siteName: 'PD GUPTA & CO'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PD GUPTA & CO - Chartered Accountants',
    description: 'Professional CA services in Nehru Place, Delhi'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true
    }
  },
  alternates: {
    canonical: 'https://pdgupta.com'
  }
}

export default function RootLayout({ children }) {
  const navigationLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/contact', label: 'Contact' }
  ]

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              '@id': 'https://pdgupta.com',
              name: 'PD GUPTA & CO - Chartered Accountants',
              alternateName: 'पीडी गुप्ता & को',
              url: 'https://pdgupta.com',
              telephone: '+917303082229',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '1003, Modi Tower, 98, 10th Floor, Nehru Place',
                addressLocality: 'New Delhi',
                addressRegion: 'Delhi',
                postalCode: '110019',
                addressCountry: 'IN'
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '28.5479269',
                longitude: '77.2488449'
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '10:00',
                closes: '19:00'
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '108',
                bestRating: '5',
                worstRating: '1'
              },
              sameAs: [
                'https://pdgupta.com'
              ]
            })
          }}
        />
      </head>
      <body className={inter.className}>
        {/* Header */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <div className="bg-blue-900 text-white py-2">
            <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-sm">
              <div className="flex items-center gap-4">
                <a href="tel:+917303082229" className="flex items-center gap-2 hover:text-blue-200">
                  <Phone className="w-4 h-4" />
                  <span>+91 73030 82229</span>
                </a>
                <span className="hidden md:inline">|</span>
                <span className="hidden md:flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Nehru Place, Delhi</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline">⭐ 4.9 / 5 • 108 Reviews</span>
              </div>
            </div>
          </div>
          <nav className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold text-blue-900">
                <div>PD GUPTA & CO</div>
                <div className="text-xs text-gray-600">Chartered Accountants</div>
              </Link>
              <div className="hidden md:flex items-center gap-6">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild>
                  <a href="tel:+917303082229">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
              </div>
              <div className="md:hidden">
                <Button size="sm" asChild>
                  <a href="tel:+917303082229">
                    <Phone className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white">
          <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">PD GUPTA & CO</h3>
                <p className="text-gray-400 mb-2">पीडी गुप्ता & को</p>
                <p className="text-gray-400 mb-4">Chartered Accountants</p>
                <div className="flex items-center gap-2 text-yellow-400 mb-2">
                  <span className="text-2xl">⭐ 4.9</span>
                  <span className="text-gray-400 text-sm">108 Reviews</span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {navigationLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Our Services</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Income Tax Return Filing</li>
                  <li>GST Registration & Returns</li>
                  <li>Tax Planning & Advisory</li>
                  <li>Company Incorporation</li>
                  <li>Audit & Assurance</li>
                  <li>Accounting & Bookkeeping</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Contact Us</h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-2">
                    <Phone className="w-5 h-5 flex-shrink-0 mt-1" />
                    <a href="tel:+917303082229" className="hover:text-white">+91 73030 82229</a>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                    <span>1003, Modi Tower, Nehru Place, New Delhi - 110019</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Mail className="w-5 h-5 flex-shrink-0 mt-1" />
                    <a href="https://pdgupta.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      www.pdgupta.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} PD GUPTA & CO - Chartered Accountants. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}