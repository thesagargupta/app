import { Card, CardContent } from '@/components/ui/card'
import { FileText, Calculator, TrendingUp, Building, Shield, Users, ClipboardCheck, BookOpen, CheckCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Our Services - ITR Filing, GST, Tax Planning | PD GUPTA & CO',
  description: 'Professional CA services: Income Tax Return filing, GST registration & returns, tax planning, company incorporation, audit, accounting, TDS, and ROC compliance in Delhi.',
  keywords: 'ITR filing Delhi, GST registration, tax planning services, company incorporation, audit services, CA services Nehru Place',
}

export default function ServicesPage() {
  const services = [
    {
      icon: <FileText className="w-10 h-10" />,
      title: 'Income Tax Return (ITR) Filing',
      description: 'Professional ITR filing services for all types of income including salary, business, capital gains, and other sources.',
      benefits: [
        'Filing for all ITR forms (ITR-1 to ITR-7)',
        'Maximum tax refunds and deductions',
        'TDS reconciliation and corrections',
        'Form 16 verification',
        'Income tax notice handling'
      ],
      targetClients: 'Salaried individuals, business owners, professionals, NRIs'
    },
    {
      icon: <Calculator className="w-10 h-10" />,
      title: 'GST Registration & Returns',
      description: 'Complete GST solutions including registration, monthly/quarterly filing, and compliance management.',
      benefits: [
        'New GST registration',
        'GST return filing (GSTR-1, GSTR-3B, GSTR-9)',
        'Input tax credit reconciliation',
        'GST notice handling',
        'GST refund claims'
      ],
      targetClients: 'Businesses, traders, service providers, e-commerce sellers'
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: 'Tax Planning & Advisory',
      description: 'Strategic tax planning to minimize tax liability and maximize savings through legal and efficient methods.',
      benefits: [
        'Personal tax planning',
        'Business structure optimization',
        'Investment planning for tax savings',
        'Advance tax calculation',
        'Tax-efficient retirement planning'
      ],
      targetClients: 'High-income individuals, business owners, investors'
    },
    {
      icon: <Building className="w-10 h-10" />,
      title: 'Company Incorporation',
      description: 'End-to-end company registration services for private limited, LLP, OPC, and partnership firms.',
      benefits: [
        'Name reservation and approval',
        'Document preparation and filing',
        'Digital signature and DIN',
        'MOA & AOA drafting',
        'Certificate of incorporation'
      ],
      targetClients: 'Startups, entrepreneurs, new businesses'
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Audit & Assurance',
      description: 'Comprehensive audit services ensuring compliance, accuracy, and transparency in financial reporting.',
      benefits: [
        'Statutory audit',
        'Tax audit (44AB)',
        'Internal audit',
        'Stock audit',
        'Bank audit'
      ],
      targetClients: 'Companies, partnerships, trusts, cooperatives'
    },
    {
      icon: <BookOpen className="w-10 h-10" />,
      title: 'Accounting & Bookkeeping',
      description: 'Professional accounting services to maintain accurate financial records and ensure regulatory compliance.',
      benefits: [
        'Daily transaction recording',
        'Financial statements preparation',
        'Bank reconciliation',
        'Accounts payable/receivable management',
        'MIS reporting'
      ],
      targetClients: 'SMEs, retail businesses, service providers'
    },
    {
      icon: <ClipboardCheck className="w-10 h-10" />,
      title: 'TDS & Payroll Compliance',
      description: 'Complete TDS and payroll management ensuring timely compliance and accurate filings.',
      benefits: [
        'TDS return filing (26Q, 27Q, 24Q, 27EQ)',
        'Form 16/16A issuance',
        'Salary processing',
        'PF and ESI compliance',
        'TDS reconciliation'
      ],
      targetClients: 'Employers, companies, businesses with employees'
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'ROC & Compliance Services',
      description: 'Annual and event-based compliance services for companies registered under MCA.',
      benefits: [
        'Annual return filing (AOC-4, MGT-7)',
        'Director KYC (DIR-3 KYC)',
        'Board meeting compliance',
        'Share capital changes',
        'Company name change'
      ],
      targetClients: 'Private limited companies, LLPs, public companies'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Professional Services</h1>
            <p className="text-xl text-blue-100 mb-4">
              Comprehensive Financial & Compliance Solutions
            </p>
            <p className="text-lg text-blue-50 leading-relaxed">
              Expert services in taxation, GST, audit, compliance, and financial advisory tailored to meet your unique business and personal needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {services.map((service, index) => (
              <div key={index} className="max-w-6xl mx-auto">
                <Card className="hover:shadow-xl transition-shadow border-2">
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-3 gap-8">
                      <div className="md:col-span-1">
                        <div className="text-blue-600 mb-4">{service.icon}</div>
                        <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                        <p className="text-gray-600 mb-4">{service.description}</p>
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <p className="font-semibold text-sm text-blue-900 mb-2">Target Clients:</p>
                          <p className="text-sm text-gray-700">{service.targetClients}</p>
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <h4 className="font-semibold text-lg mb-4">Key Services & Benefits:</h4>
                        <div className="space-y-3">
                          {service.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                              <p className="text-gray-700">{benefit}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6">
                          <Button asChild>
                            <Link href="/contact">
                              Get Started
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Services</h2>
              <p className="text-gray-600 text-lg">
                Experience the difference with PD GUPTA & CO
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Expert Team</h3>
                  <p className="text-gray-600">Certified Chartered Accountants with extensive experience in all aspects of taxation and compliance</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Personalized Solutions</h3>
                  <p className="text-gray-600">Customized services tailored to your specific business needs and financial goals</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Timely Delivery</h3>
                  <p className="text-gray-600">We ensure all filings and submissions are completed well before deadlines</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Transparent Pricing</h3>
                  <p className="text-gray-600">No hidden costs - clear pricing structure discussed upfront</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Professional Assistance?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact our expert team today for a free consultation. We're here to help you navigate all your financial and compliance needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50" asChild>
              <a href="tel:+917303082229">Call +91 73030 82229</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/contact">Schedule Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}