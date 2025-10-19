import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sun, Zap, DollarSign, Leaf, Shield, TrendingDown, ArrowRight, Star } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f7dc6f] via-[#f4d03f] to-[#f7dc6f] py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <h1 className="font-heading text-4xl font-bold leading-tight text-[#2c3e50] md:text-5xl lg:text-6xl">
                Power Your Home with <span className="text-balance text-[#1e8449]">Clean Solar Energy</span>
              </h1>
              <p className="text-pretty text-lg leading-relaxed text-[#2c3e50]/80 md:text-xl">
                Transform your home with renewable energy. Save money, reduce your carbon footprint, and enjoy energy
                independence with our premium solar solutions.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-[#1e8449] text-white hover:bg-[#186a3b]">
                  <Link href="/contact">
                    Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[#2c3e50] text-[#2c3e50] hover:bg-[#2c3e50] hover:text-white bg-transparent"
                >
                  <Link href="/products">View Products</Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e8449]">
                    <Star className="h-5 w-5 fill-[#f7dc6f] text-[#f7dc6f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3e50]">4.9/5 Rating</p>
                    <p className="text-sm text-[#2c3e50]/70">500+ Reviews</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e8449]">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3e50]">25-Year</p>
                    <p className="text-sm text-[#2c3e50]/70">Warranty</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/modern-house-with-solar-panels-on-roof-sunny-day.jpg"
                alt="Modern home with solar panels"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold text-[#2c3e50] md:text-4xl">
              Why Choose Lemon Energy?
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-[#95a5a6]">
              We make solar simple, affordable, and reliable. Here's what sets us apart from the competition.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-[#e8eaed] transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <DollarSign className="h-6 w-6 text-[#2c3e50]" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Save Money</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  Reduce your electricity bills by up to 70% and take advantage of federal tax incentives.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed] transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <Leaf className="h-6 w-6 text-[#2c3e50]" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Go Green</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  Reduce your carbon footprint and contribute to a cleaner, more sustainable future.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed] transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <Zap className="h-6 w-6 text-[#2c3e50]" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Energy Independence</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  Generate your own power and protect yourself from rising utility costs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed] transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <Sun className="h-6 w-6 text-[#2c3e50]" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Premium Panels</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  We use only the highest quality solar panels with industry-leading efficiency ratings.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed] transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <Shield className="h-6 w-6 text-[#2c3e50]" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">25-Year Warranty</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  Comprehensive warranty coverage for panels, inverters, and installation workmanship.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed] transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <TrendingDown className="h-6 w-6 text-[#2c3e50]" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Increase Home Value</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  Solar panels can increase your property value by an average of 4-6%.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-[#f8f9fa] py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold text-[#2c3e50] md:text-4xl">Simple 4-Step Process</h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-[#95a5a6]">
              From consultation to installation, we make going solar easy and stress-free.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1e8449] text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Free Consultation</h3>
              <p className="leading-relaxed text-[#95a5a6]">
                We assess your energy needs and design a custom solar solution for your home.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1e8449] text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Custom Design</h3>
              <p className="leading-relaxed text-[#95a5a6]">
                Our experts create a tailored system optimized for maximum energy production.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1e8449] text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Professional Installation</h3>
              <p className="leading-relaxed text-[#95a5a6]">
                Certified technicians install your system quickly and safely, usually in 1-3 days.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1e8449] text-2xl font-bold text-white">
                4
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Start Saving</h3>
              <p className="leading-relaxed text-[#95a5a6]">
                Begin generating clean energy and watch your electricity bills drop immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold text-[#2c3e50] md:text-4xl">What Our Customers Say</h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-[#95a5a6]">
              Join thousands of satisfied homeowners who've made the switch to solar.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-[#e8eaed]">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#f7dc6f] text-[#f7dc6f]" />
                  ))}
                </div>
                <p className="mb-4 leading-relaxed text-[#2c3e50]">
                  "Lemon Energy made the entire process seamless. Our electricity bill has dropped by 65% and we're
                  thrilled with the results!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7dc6f] font-semibold text-[#2c3e50]">
                    SM
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3e50]">Sarah Martinez</p>
                    <p className="text-sm text-[#95a5a6]">Los Angeles, CA</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed]">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#f7dc6f] text-[#f7dc6f]" />
                  ))}
                </div>
                <p className="mb-4 leading-relaxed text-[#2c3e50]">
                  "Professional team, quality equipment, and excellent customer service. Highly recommend Lemon Energy
                  to anyone considering solar!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7dc6f] font-semibold text-[#2c3e50]">
                    JC
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3e50]">James Chen</p>
                    <p className="text-sm text-[#95a5a6]">San Diego, CA</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed]">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#f7dc6f] text-[#f7dc6f]" />
                  ))}
                </div>
                <p className="mb-4 leading-relaxed text-[#2c3e50]">
                  "Best investment we've made for our home. The installation was quick and our system has been
                  performing flawlessly for 2 years."
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7dc6f] font-semibold text-[#2c3e50]">
                    EP
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3e50]">Emily Parker</p>
                    <p className="text-sm text-[#95a5a6]">San Francisco, CA</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1e8449] py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
            Ready to Make the Switch to Solar?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg leading-relaxed text-white/90">
            Get a free, no-obligation quote today and discover how much you can save with solar energy.
          </p>
          <Button asChild size="lg" className="bg-[#f7dc6f] text-[#2c3e50] hover:bg-[#f4d03f]">
            <Link href="/contact">
              Get Your Free Quote <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
