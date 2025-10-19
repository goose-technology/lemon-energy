import { Card, CardContent } from "@/components/ui/card"
import { Target, Heart, Users, Award, CheckCircle2, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#f7dc6f] via-[#f4d03f] to-[#f7dc6f] py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-[#2c3e50] md:text-5xl lg:text-6xl">
            About Lemon Energy
          </h1>
          <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-[#2c3e50]/80 md:text-xl">
            We're on a mission to make clean, renewable energy accessible to every homeowner. Since 2015, we've helped
            thousands of families transition to solar power.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 font-heading text-3xl font-bold text-[#2c3e50] md:text-4xl">Our Story</h2>
              <div className="space-y-4 leading-relaxed text-[#95a5a6]">
                <p>
                  Lemon Energy was founded in 2015 by a team of renewable energy enthusiasts who believed that solar
                  power should be simple, affordable, and accessible to everyone. What started as a small operation with
                  just five employees has grown into one of California's most trusted solar installation companies.
                </p>
                <p>
                  We've installed over 5,000 solar systems across California, helping families save millions of dollars
                  on their energy bills while reducing carbon emissions by thousands of tons. Our commitment to quality,
                  transparency, and customer satisfaction has earned us a 4.9-star rating and countless referrals from
                  happy customers.
                </p>
                <p>
                  Today, we continue to innovate and expand our services, offering cutting-edge solar technology,
                  battery storage solutions, and comprehensive energy management systems. Our goal remains the same: to
                  power a sustainable future, one home at a time.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/solar-installation-team-working-on-residential-roof.jpg"
                alt="Lemon Energy team installing solar panels"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-[#f8f9fa] py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-[#e8eaed]">
              <CardContent className="p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <Target className="h-7 w-7 text-[#2c3e50]" />
                </div>
                <h3 className="mb-4 font-heading text-2xl font-bold text-[#2c3e50]">Our Mission</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  To accelerate the transition to renewable energy by making solar power accessible, affordable, and
                  hassle-free for homeowners. We believe everyone deserves the opportunity to reduce their carbon
                  footprint while saving money on energy costs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed]">
              <CardContent className="p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-[#f7dc6f]">
                  <Heart className="h-7 w-7 text-[#2c3e50]" />
                </div>
                <h3 className="mb-4 font-heading text-2xl font-bold text-[#2c3e50]">Our Vision</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  A future where every home is powered by clean, renewable energy. We envision communities that are
                  energy-independent, environmentally conscious, and economically empowered through sustainable solar
                  solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold text-[#2c3e50] md:text-4xl">Our Core Values</h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-[#95a5a6]">
              These principles guide everything we do, from customer interactions to installation practices.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#1e8449]">
                <CheckCircle2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Quality First</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  We use only premium materials and employ certified professionals to ensure every installation meets
                  the highest standards.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#1e8449]">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Customer-Centric</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  Your satisfaction is our priority. We provide transparent pricing, clear communication, and ongoing
                  support.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#1e8449]">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Environmental Stewardship</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  We're committed to reducing carbon emissions and promoting sustainable practices in everything we do.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#1e8449]">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Integrity</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  We operate with honesty and transparency, providing accurate information and fair pricing without
                  hidden fees.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#1e8449]">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Innovation</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  We stay at the forefront of solar technology, continuously improving our products and services.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#1e8449]">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-[#2c3e50]">Excellence</h3>
                <p className="leading-relaxed text-[#95a5a6]">
                  We strive for excellence in every project, from initial consultation to post-installation support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#1e8449] py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mb-2 font-heading text-4xl font-bold text-white md:text-5xl">5,000+</div>
              <p className="text-lg text-white/90">Systems Installed</p>
            </div>
            <div className="text-center">
              <div className="mb-2 font-heading text-4xl font-bold text-white md:text-5xl">4.9/5</div>
              <p className="text-lg text-white/90">Customer Rating</p>
            </div>
            <div className="text-center">
              <div className="mb-2 font-heading text-4xl font-bold text-white md:text-5xl">25 Years</div>
              <p className="text-lg text-white/90">Warranty Coverage</p>
            </div>
            <div className="text-center">
              <div className="mb-2 font-heading text-4xl font-bold text-white md:text-5xl">$50M+</div>
              <p className="text-lg text-white/90">Customer Savings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold text-[#2c3e50] md:text-4xl">
              Meet Our Leadership Team
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-[#95a5a6]">
              Experienced professionals dedicated to making solar energy accessible to everyone.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-[#e8eaed]">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#f7dc6f] text-3xl font-bold text-[#2c3e50]">
                  MJ
                </div>
                <h3 className="mb-1 font-heading text-xl font-semibold text-[#2c3e50]">Michael Johnson</h3>
                <p className="mb-3 text-sm font-medium text-[#1e8449]">CEO & Founder</p>
                <p className="leading-relaxed text-[#95a5a6]">
                  15+ years in renewable energy. Former engineer at Tesla Energy, passionate about sustainable
                  solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed]">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#f7dc6f] text-3xl font-bold text-[#2c3e50]">
                  SR
                </div>
                <h3 className="mb-1 font-heading text-xl font-semibold text-[#2c3e50]">Sarah Rodriguez</h3>
                <p className="mb-3 text-sm font-medium text-[#1e8449]">Chief Operations Officer</p>
                <p className="leading-relaxed text-[#95a5a6]">
                  Expert in solar installation logistics. Ensures every project is completed on time and exceeds
                  expectations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#e8eaed]">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#f7dc6f] text-3xl font-bold text-[#2c3e50]">
                  DK
                </div>
                <h3 className="mb-1 font-heading text-xl font-semibold text-[#2c3e50]">David Kim</h3>
                <p className="mb-3 text-sm font-medium text-[#1e8449]">Chief Technology Officer</p>
                <p className="leading-relaxed text-[#95a5a6]">
                  Solar technology innovator. Leads our R&D efforts to bring cutting-edge solutions to customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#f8f9fa] py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-[#2c3e50] md:text-4xl">
            Ready to Join Our Solar Family?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg leading-relaxed text-[#95a5a6]">
            Let's work together to create a cleaner, more sustainable future for your home and community.
          </p>
          <Button asChild size="lg" className="bg-[#1e8449] text-white hover:bg-[#186a3b]">
            <Link href="/contact">Get Started Today</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
