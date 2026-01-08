import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export const metadata = {
  title: 'Contact Us - Call +91 73030 82229 | PD GUPTA & CO, Nehru Place',
  description: 'Contact PD GUPTA & CO for professional CA services. Office: Modi Tower, Nehru Place, Delhi. Phone: +91 73030 82229. Open Mon-Sat 10 AM - 7 PM. Book consultation now.',
  keywords: 'contact CA Nehru Place, PD Gupta contact, CA firm address Delhi, book CA consultation',
}

export default function ContactPage() {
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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-blue-100">
              Get in touch with our expert team for professional consultation
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Your Name *</label>
                      <Input
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <Input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address *</label>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Your Requirement *</label>
                      <Textarea
                        placeholder="Tell us about your requirement"
                        value={formData.requirement}
                        onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                        rows={6}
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

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Phone className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-lg mb-2">Phone</p>
                          <a href="tel:+917303082229" className="text-blue-600 hover:underline text-lg">
                            +91 73030 82229
                          </a>
                          <p className="text-gray-600 text-sm mt-1">Call us for immediate assistance</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-lg mb-2">Website</p>
                          <a href="https://pdgupta.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            www.pdgupta.com
                          </a>
                          <p className="text-gray-600 text-sm mt-1">Visit our official website</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-lg mb-2">Office Address</p>
                          <p className="text-gray-700">
                            1003, Modi Tower, 98, 10th Floor,<br />
                            Nehru Place, New Delhi – 110019, India
                          </p>
                          <p className="text-gray-600 text-sm mt-2">Plus Code: G7X2+2X, Delhi</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Clock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-lg mb-2">Office Hours</p>
                          <p className="text-gray-700">Monday - Saturday</p>
                          <p className="text-gray-700">10:00 AM - 7:00 PM</p>
                          <p className="text-red-600 mt-1">Sunday: Closed</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="space-y-3">
                <Button size="lg" className="w-full" asChild>
                  <a href="tel:+917303082229">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now: +91 73030 82229
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="w-full" asChild>
                  <a href="https://wa.me/917303082229" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Visit Our Office</h2>
            <Card>
              <CardContent className="p-0">
                <div className="h-96 w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.8358086441877!2d77.24884931508022!3d28.547926982445634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e564c3d4cf%3A0x82ae17c4e7bdd9f6!2sNehru%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
            <div className="mt-6 text-center">
              <p className="text-gray-600 mb-4">
                We are conveniently located in Modi Tower, Nehru Place - Delhi's premier business district.
                Easy access via metro (Nehru Place Metro Station) and road.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}