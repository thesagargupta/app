import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Client Reviews & Testimonials - 4.9★ Rating | PD GUPTA & CO',
  description: 'Read 108+ Google reviews from satisfied clients of PD GUPTA & CO. Rated 4.9/5 for professional CA services in Nehru Place, Delhi. Trusted by 1000+ clients.',
  keywords: 'CA reviews Delhi, PD Gupta reviews, best CA firm testimonials, chartered accountant reviews Nehru Place',
}

export default function ReviewsPage() {
  const reviews = [
    {
      name: 'Arushi',
      rating: 5,
      date: '2 months ago',
      text: 'Best CA firm in Nehru Place. Very professional and knowledgeable team. They helped me with ITR filing and explained everything clearly. Highly recommended!'
    },
    {
      name: 'Robin Sanghi',
      rating: 5,
      date: '3 months ago',
      text: 'Highly recommend for expertise and prompt service. We engaged them for GST registration and tax planning. They are very thorough and responsive.'
    },
    {
      name: 'Jithin Jose',
      rating: 5,
      date: '1 month ago',
      text: 'Very honest and reliable team. They handle all our company compliance work efficiently. PD Gupta & Co has been instrumental in keeping our books in order.'
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      date: '4 months ago',
      text: 'Excellent service! They took care of our company incorporation from start to finish. The team is professional, courteous, and very knowledgeable about all legal requirements.'
    },
    {
      name: 'Rajesh Kumar',
      rating: 5,
      date: '2 months ago',
      text: 'Very satisfied with their tax planning services. They helped me save a significant amount on taxes legally. Professional approach and great advice.'
    },
    {
      name: 'Neha Gupta',
      rating: 5,
      date: '3 weeks ago',
      text: 'Best CA for startup companies. They guided us through GST registration, company incorporation, and all compliance matters. Very helpful and patient with all our queries.'
    },
    {
      name: 'Amit Verma',
      rating: 5,
      date: '5 months ago',
      text: 'I have been taking their services for the past 3 years for ITR filing. Always on time, very professional, and they ensure maximum refunds. Highly recommend!'
    },
    {
      name: 'Sanjay Patel',
      rating: 5,
      date: '1 month ago',
      text: 'Excellent audit services. The team conducted our statutory audit very professionally and provided valuable insights. Will definitely continue working with them.'
    },
    {
      name: 'Kavita Singh',
      rating: 5,
      date: '6 months ago',
      text: 'Very reliable for all accounting and bookkeeping needs. They maintain our books accurately and provide timely MIS reports. Great professional service!'
    },
    {
      name: 'Vikram Malhotra',
      rating: 4,
      date: '2 months ago',
      text: 'Good experience overall. They handled our TDS filing and GST returns efficiently. The team is knowledgeable and responsive to queries.'
    },
    {
      name: 'Deepak Agarwal',
      rating: 5,
      date: '3 months ago',
      text: 'Highly professional team. They helped resolve a GST notice issue quickly and efficiently. Their expertise in tax laws is commendable.'
    },
    {
      name: 'Anjali Mehta',
      rating: 5,
      date: '4 weeks ago',
      text: 'Best CA firm in Delhi for small businesses. They take care of all our compliance requirements - GST, TDS, ROC filing - everything. Very reliable!'
    }
  ]

  const ratingDistribution = [
    { stars: 5, count: 98, percentage: 91 },
    { stars: 4, count: 8, percentage: 7 },
    { stars: 3, count: 2, percentage: 2 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 0, percentage: 0 }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 bg-white text-blue-900 px-8 py-4 rounded-full text-2xl font-bold mb-6">
              <Star className="w-8 h-8 fill-yellow-400 text-yellow-400" />
              <span>4.9 / 5.0</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Client Reviews & Testimonials</h1>
            <p className="text-xl text-blue-100">
              Based on 108 Google Reviews from our satisfied clients
            </p>
          </div>
        </div>
      </section>

      {/* Rating Distribution */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold text-blue-900 mb-2">4.9</div>
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600">Based on 108 reviews</p>
                </div>
                <div className="space-y-3">
                  {ratingDistribution.map((rating) => (
                    <div key={rating.stars} className="flex items-center gap-4">
                      <div className="flex items-center gap-1 w-20">
                        <span className="font-semibold">{rating.stars}</span>
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      </div>
                      <div className="flex-1">
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400"
                            style={{ width: `${rating.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="w-16 text-right text-sm text-gray-600">
                        {rating.count} reviews
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">What Our Clients Say</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">"{review.text}"</p>
                    <p className="font-semibold text-blue-900">— {review.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Trusted by 1000+ Clients</h2>
              <p className="text-gray-600 text-lg">
                Across various industries and business types
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-blue-900 mb-2">91%</div>
                  <p className="text-gray-600">5-Star Reviews</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-blue-900 mb-2">1000+</div>
                  <p className="text-gray-600">Happy Clients</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-blue-900 mb-2">100%</div>
                  <p className="text-gray-600">Satisfaction Rate</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience Our Professional Service</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our growing list of satisfied clients. Contact us today for expert financial and compliance solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50" asChild>
              <a href="tel:+917303082229">Call +91 73030 82229</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}