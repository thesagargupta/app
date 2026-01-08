import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle, Award, Users, TrendingUp, Shield, Target, Heart, Briefcase } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'About Us - PD GUPTA & CO | Professional CA Firm in Delhi',
  description: 'Learn about PD GUPTA & CO, a trusted Chartered Accountant firm in Nehru Place, Delhi. Expert team with 15+ years experience in taxation, audit, and compliance services.',
  keywords: 'About PD Gupta, CA firm Delhi, professional accountants, Nehru Place CA, chartered accountants',
}

export default function AboutPage() {
  const values = [
    { icon: <Shield className="w-8 h-8" />, title: 'Professional Ethics', description: 'We uphold the highest standards of professional integrity and confidentiality' },
    { icon: <Heart className="w-8 h-8" />, title: 'Client-Centric', description: 'Your success is our priority. We provide personalized solutions for your needs' },
    { icon: <Award className="w-8 h-8" />, title: 'Excellence', description: 'Committed to delivering superior quality in every service we provide' },
    { icon: <Target className="w-8 h-8" />, title: 'Timely Delivery', description: 'We respect deadlines and ensure prompt service delivery' }
  ]

  const whyChoose = [
    'Certified Chartered Accountants with extensive industry experience',
    'Comprehensive knowledge of Indian taxation and compliance laws',
    'Personalized attention to each client\'s unique requirements',
    'Transparent pricing with no hidden costs',
    'Located in prime business district of Nehru Place, Delhi',
    'Proven track record with 4.9★ rating and 108+ satisfied clients',
    'Expert guidance for individuals, SMEs, startups, and corporates',
    'Efficient processes ensuring timely filing and compliance'
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About PD GUPTA & CO</h1>
            <p className="text-xl text-blue-100 mb-4">पीडी गुप्ता & को</p>
            <p className="text-lg text-blue-50 leading-relaxed">
              A trusted name in professional accounting and taxation services, serving clients across Delhi NCR with integrity, expertise, and dedication.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
                alt="Professional CA Services"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  <strong>PD GUPTA & CO</strong> is a professional Chartered Accountant firm based in Nehru Place, Delhi, offering comprehensive financial, taxation, and compliance services to individuals, businesses, and corporate entities.
                </p>
                <p>
                  Our team of experienced and certified Chartered Accountants brings deep expertise in Indian taxation laws, GST compliance, corporate regulations, and financial advisory. We are committed to providing honest, transparent, and result-oriented services that help our clients achieve their financial goals.
                </p>
                <p>
                  With a client-centric approach and focus on building long-term relationships, we have earned the trust of over 1000+ clients across various industries. Our 4.9★ Google rating with 108 reviews reflects our commitment to excellence and customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-blue-600 flex justify-center mb-4">{value.icon}</div>
                  <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose PD GUPTA & CO</h2>
              <p className="text-gray-600 text-lg">
                Your trusted partner for all financial and compliance needs
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {whyChoose.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg hover:bg-blue-50 transition-colors">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">1000+</div>
              <p className="text-blue-100">Satisfied Clients</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">4.9★</div>
              <p className="text-blue-100">Google Rating</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">108</div>
              <p className="text-blue-100">Client Reviews</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
              <p className="text-blue-100">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Who We Serve</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Tailored solutions for diverse client needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-3">Individuals</h3>
                <p className="text-gray-600">Salaried professionals, freelancers, and individuals requiring ITR filing and tax planning services</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Briefcase className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-3">Small & Medium Businesses</h3>
                <p className="text-gray-600">MSMEs requiring GST, accounting, bookkeeping, and compliance services</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-3">Corporates & Startups</h3>
                <p className="text-gray-600">Company incorporation, audit, ROC filing, and strategic tax advisory</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Get in touch with our expert team for a consultation. We're here to help you with all your financial and compliance needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <a href="tel:+917303082229">Call +91 73030 82229</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}