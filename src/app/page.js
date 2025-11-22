"use client";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MapPin, Phone, Mail, Clock, Star } from "lucide-react";
import businessInfo from "@/data/businessInfo.json";
import ServicesCarousel from "@/components/ServicesCarousel";
import ReviewsCarousel from "@/components/ReviewsCarousel";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-90vh flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black-50 to-black z-10" />
        <div className="absolute inset-0 hero-bg-gradient opacity-50" />

        {/* Content */}
        <div className="container relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-bold tracking-widest mb-4 text-sm md:text-base uppercase">Premium Auto Detailing</h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tighter hero-gradient-text">
              RESTORE.<br />PROTECT.<br />SHINE.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              Big Island Auto Care provides high-quality detailing, ceramic coatings, and paint correction in Hilo, Hawaii. We treat every car like our own.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a href="#services" className="btn-primary flex items-center gap-2 group">
                View Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="tel:8082388022" className="btn-outline">
                Call (808) 238-8022
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional detailing packages tailored to your vehicle's needs.
          </p>
        </div>

        <div className="-mx-4 md:mx-0">
          <ServicesCarousel />
        </div>
      </section>

      {/* Reviews Section */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest mb-4 text-sm md:text-base uppercase">Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">What Our Clients Say</h3>
          <p className="text-gray-400 leading-relaxed">
            Don't just take our word for it. Here's what our customers have to say about their experience with Big Island Auto Care.
          </p>
        </div>
        <div className="-mx-4 md:mx-0">
          <ReviewsCarousel />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-surface/50">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">About Us</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>{businessInfo.description}</p>
                <p>
                  We strive to provide every customer with exceptional service and high-quality results.
                  Whether your vehicle needs ceramic coating, scratch repair, paint correction, or a full detail,
                  we approach every job with attention to detail and genuine care.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {["Family Owned", "Premium Products", "Satisfaction Guaranteed", "Licensed & Insured"].map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-medium text-white">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {feat}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden bg-surface border border-white/10 flex items-center justify-center">
              {/* Placeholder for an image if we had one, or a nice gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black" />
              <div className="relative z-10 text-center p-8">
                <Star className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">5-Star Service</h3>
                <p className="text-gray-400">Hilo's Trusted Auto Detailer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container px-4 mb-20">
        <div className="glass-panel p-8 md:p-12 rounded-3xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white-5 rounded-full">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Visit Us</h3>
                    <p className="text-gray-400">{businessInfo.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white-5 rounded-full">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Call Us</h3>
                    <a href={`tel:${businessInfo.contact.phone.replace(/\D/g, '')}`} className="text-gray-400 hover:text-white transition-colors">
                      {businessInfo.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white-5 rounded-full">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Email Us</h3>
                    <a href={`mailto:${businessInfo.contact.email}`} className="text-gray-400 hover:text-white transition-colors">
                      {businessInfo.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black-20 p-6 rounded-2xl border border-white-5">
              <h3 className="font-bold mb-4">Business Hours</h3>
              <div className="space-y-3">
                {Object.entries(businessInfo.hours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-gray-400">{day}</span>
                    <span className="font-medium">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
