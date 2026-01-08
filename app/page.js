'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Phone, Mail, MapPin, Clock, Star, CheckCircle, FileText, Calculator, Building, Users, TrendingUp, Shield, ArrowRight, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Form submission logic here
    alert('Thank you for your inquiry. We will contact you soon!')
    setFormData({ name: '', phone: '', email: '', requirement: '' })
  }

  const services = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Income Tax Return Filing',
      description: 'Expert ITR filing services for individuals and businesses with maximum refunds and compliance'
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: 'GST Registration & Returns',
      description: 'Complete GST solutions including registration, filing, and compliance management'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Tax Planning & Advisory',
      description: 'Strategic tax planning to minimize liabilities and maximize savings legally'
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Company Incorporation',
      description: 'End-to-end company registration services for startups and businesses'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Audit & Assurance',
      description: 'Comprehensive audit services ensuring compliance and financial accuracy'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Accounting & Bookkeeping',
      description: 'Professional accounting services to maintain accurate financial records'
    }
  ]

  const reviews = [
    {
      name: 'Arushi',
      rating: 5,
      text: 'Best CA firm in Nehru Place. Very professional and knowledgeable team.'
    },
    {
      name: 'Robin Sanghi',
      rating: 5,
      text: 'Highly recommend for expertise and prompt service. Helped us with GST and tax planning.'
    },
    {
      name: 'Jithin Jose',
      rating: 5,
      text: 'Very honest and reliable team. They handle all our company compliance work efficiently.'
    }
  ]

  const trustIndicators = [
    { icon: <CheckCircle className="w-6 h-6" />, title: 'Professional Ethics', description: 'Certified and experienced professionals' },
    { icon: <CheckCircle className="w-6 h-6" />, title: 'Expert Guidance', description: 'Comprehensive tax and compliance solutions' },
    { icon: <CheckCircle className="w-6 h-6" />, title: 'Prompt Service', description: 'Timely delivery and responsive support' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ⭐ 4.9 / 5 Rating • 108 Google Reviews
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                PD GUPTA & CO
              </h1>
              <p className="text-xl md:text-2xl mb-2 text-blue-100">
                पीडी गुप्ता & को
              </p>
              <p className="text-xl md:text-2xl mb-6 text-blue-100 font-semibold">
                Chartered Accountants
              </p>
              <p className="text-lg mb-8 text-blue-50 max-w-xl">
                Professional Tax, GST & Compliance Solutions in Nehru Place, Delhi. Trusted by 1000+ clients for honest and expert financial services.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50" asChild>
                  <a href="tel:+917303082229">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                  <a href="https://wa.me/917303082229" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                  <Link href="#contact">
                    Book Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"
                  alt="Professional CA Consultation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {trustIndicators.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="text-blue-600 flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Professional Services</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive financial and compliance solutions for individuals, businesses, and corporates
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2 hover:border-blue-200">
                <CardContent className="p-6">
                  <div className="text-blue-600 mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link href="/services" className="text-blue-600 font-semibold hover:underline inline-flex items-center">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/services">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose PD GUPTA & CO</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Experienced Professionals</h3>
                    <p className="text-blue-100">Certified Chartered Accountants with years of expertise in taxation and compliance</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Client-Centric Approach</h3>
                    <p className="text-blue-100">Personalized solutions tailored to your specific business and financial needs</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Prime Location</h3>
                    <p className="text-blue-100">Conveniently located in Nehru Place, Delhi's premier business district</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Trusted by 1000+ Clients</h3>
                    <p className="text-blue-100">Proven track record with excellent Google reviews and client satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
                alt="Professional Team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-bold mb-4">
              <Star className="w-6 h-6 fill-white" />
              <span>4.9 / 5</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 text-lg">108 Google Reviews from satisfied clients</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
                  <p className="font-semibold text-blue-900">— {review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" variant="outline" asChild>
              <Link href="/reviews">View All Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-gray-600 text-lg">Schedule a consultation with our expert team</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input
                        placeholder="Your Name *"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="tel"
                        placeholder="Phone Number *"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Your Requirement *"
                        value={formData.requirement}
                        onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full">
                      Submit Inquiry
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Phone</p>
                      <a href="tel:+917303082229" className="text-blue-600 hover:underline">
                        +91 73030 82229
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Website</p>
                      <a href="https://pdgupta.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        www.pdgupta.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Address</p>
                      <p className="text-gray-600">
                        1003, Modi Tower, 98, 10th Floor,<br />
                        Nehru Place, New Delhi – 110019, India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Office Hours</p>
                      <p className="text-gray-600">Monday - Saturday: 10:00 AM - 7:00 PM</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <Button size="lg" asChild className="flex-1">
                  <a href="tel:+917303082229">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild className="flex-1">
                  <a href="https://wa.me/917303082229" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.8358086441877!2d77.24884931508022!3d28.547926982445634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e564c3d4cf%3A0x82ae17c4e7bdd9f6!2sNehru%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  )
}