import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-[#e8eaed] bg-[#2c3e50] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f7dc6f]">
                <span className="text-2xl font-bold text-[#2c3e50]">🍋</span>
              </div>
              <span className="font-heading text-xl font-bold">Lemon Energy</span>
            </div>
            <p className="text-sm leading-relaxed text-[#95a5a6]">
              Transforming homes with clean, renewable solar energy. Expert installation and exceptional service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-[#95a5a6] transition-colors hover:text-[#f7dc6f]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-[#95a5a6] transition-colors hover:text-[#f7dc6f]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-[#95a5a6] transition-colors hover:text-[#f7dc6f]">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-[#95a5a6] transition-colors hover:text-[#f7dc6f]">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-[#95a5a6] transition-colors hover:text-[#f7dc6f]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-[#95a5a6]">Solar Panel Installation</li>
              <li className="text-sm text-[#95a5a6]">Energy Storage Solutions</li>
              <li className="text-sm text-[#95a5a6]">System Maintenance</li>
              <li className="text-sm text-[#95a5a6]">Energy Consultation</li>
              <li className="text-sm text-[#95a5a6]">Financing Options</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#f7dc6f]" />
                <span className="text-sm text-[#95a5a6]">123 Solar Street, Green City, CA 90210</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-[#f7dc6f]" />
                <span className="text-sm text-[#95a5a6]">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-[#f7dc6f]" />
                <span className="text-sm text-[#95a5a6]">info@lemonenergy.com</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#34495e] transition-colors hover:bg-[#f7dc6f]"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#34495e] transition-colors hover:bg-[#f7dc6f]"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#34495e] transition-colors hover:bg-[#f7dc6f]"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#34495e] transition-colors hover:bg-[#f7dc6f]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-[#34495e] pt-8 text-center">
          <p className="text-sm text-[#95a5a6]">© {new Date().getFullYear()} Lemon Energy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
