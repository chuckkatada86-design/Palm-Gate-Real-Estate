"use client"

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from 'next/image';

import { 
  MapPin, 
  Phone, 
  Mail, 
  Building2,
  Key,
  TrendingUp,
  Users,
  Award,
  Shield,
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });




const handleInputChange = (field: keyof typeof formData, value: string) => {
  setFormData(prev => ({ ...prev, [field]: value }));
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%), url("https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 z-30 p-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-2xl font-bold text-white">
              <span className="text-amber-400">Palm Gate</span> Real Estate
            </div>
            <div className="hidden md:flex space-x-8 text-white">
              <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
              <a href="#properties" className="hover:text-amber-400 transition-colors">Properties</a>
              <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
              <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Luxury Real Estate in
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500"> Dubai</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover exceptional properties in the world&aposs most dynamic city. 
              From luxury penthouses to prime commercial spaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-8 py-4 text-lg font-semibold"
              >
                Explore Properties
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-gray-700 hover:bg-white hover:text-slate-900 px-8 py-4 text-lg font-semibold"
              >
                Schedule Consultation
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Our Premium Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive real estate solutions tailored to Dubai&aposs luxury market
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "Property Sales",
                description: "Exclusive access to Dubai&aposs finest residential and commercial properties",
                color: "bg-blue-500"
              },
              {
                icon: Key,
                title: "Premium Rentals",
                description: "Luxury rental properties in prime Dubai locations",
                color: "bg-amber-500"
              },
              {
                icon: TrendingUp,
                title: "Investment Advisory",
                description: "Strategic guidance for profitable real estate investments",
                color: "bg-emerald-500"
              },
              {
                icon: Shield,
                title: "Property Management",
                description: "Comprehensive management services for property owners",
                color: "bg-purple-500"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 ${service.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Featured Properties
            </h2>
            <p className="text-xl text-gray-600">
              Hand-picked luxury properties in Dubai&aposs most prestigious locations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                price: "AED 2,850,000",
                title: "Downtown Dubai Penthouse",
                location: "Burj Khalifa District",
                beds: 3,
                baths: 4,
                area: "2,450 sq ft",
                tag: "FEATURED"
              },
              {
                image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                price: "AED 1,950,000",
                title: "Dubai Marina Villa",
                location: "Marina Walk",
                beds: 4,
                baths: 5,
                area: "3,200 sq ft",
                tag: "NEW"
              },
              {
                image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                price: "AED 3,200,000",
                title: "Palm Jumeirah Apartment",
                location: "The Palm",
                beds: 2,
                baths: 3,
                area: "1,850 sq ft",
                tag: "LUXURY"
              }
            ].map((property, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative">
                <Image 
  src={property.image}
  alt={property.title}
  width={600}
  height={400}
  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
/>
                    <Badge className="absolute top-4 left-4 bg-amber-500 hover:bg-amber-600">
                      {property.tag}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <div className="text-2xl font-bold text-amber-600 mb-2">{property.price}</div>
                      <h3 className="text-xl font-semibold text-slate-800">{property.title}</h3>
                      <p className="text-gray-600 flex items-center mt-1">
                        <MapPin className="w-4 h-4 mr-1" />
                        {property.location}
                      </p>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 border-t pt-4">
                      <span>{property.beds} Beds</span>
                      <span>{property.baths} Baths</span>
                      <span>{property.area}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="px-8">
              View All Properties
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Dubai&aposs Trusted Real Estate Partner
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                With over a decade of excellence in Dubai&aposs luxury real estate market, 
                Palm Gate Real Estate has established itself as the premier choice for 
                discerning clients seeking exceptional properties and unmatched service.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Deep expertise in Dubai&aposs luxury property market",
                  "Exclusive access to off-market properties",
                  "Personalized service from acquisition to closing",
                  "Comprehensive after-sales support and management"
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-8">
                {[
                  { number: "500+", label: "Properties Sold" },
                  { number: "10+", label: "Years Experience" },
                  { number: "98%", label: "Client Satisfaction" }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-amber-600">{stat.number}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
            <Image 
  src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  alt="Dubai skyline"
  width={800}
  height={600}
  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
/>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800">Award Winning</div>
                    <div className="text-sm text-gray-600">Excellence in Real Estate</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-600">
              Ready to find your dream property in Dubai? Let&aposs start the conversation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Input
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="h-12"
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="h-12"
                      />
                    </div>
                  </div>
                  <div>
                    <Input
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div>
                    <Textarea
                      placeholder="Tell us about your property requirements..."
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="h-32 resize-none"
                    />
                  </div>
                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 h-12"
                  >
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">Office Address</div>
                      <div className="text-gray-600">Sheikh Zayed Road, Dubai, UAE</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">Phone</div>
                      <div className="text-gray-600">+971 4 XXX XXXX</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">Email</div>
                      <div className="text-gray-600">info@palmgatere.com</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl text-white">
                <h4 className="text-xl font-semibold mb-4">Office Hours</h4>
                <div className="space-y-2 text-gray-300">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>By Appointment</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="text-2xl font-bold mb-4">
                <span className="text-amber-400">Palm Gate</span> Real Estate
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Dubai&aposs premier luxury real estate agency, specializing in high-end 
                residential and commercial properties across the emirate.
              </p>
              <div className="flex space-x-4">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 transition-colors cursor-pointer">
                    <Users className="w-5 h-5" />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-white cursor-pointer">Properties for Sale</div>
                <div className="hover:text-white cursor-pointer">Rental Properties</div>
                <div className="hover:text-white cursor-pointer">Investment Opportunities</div>
                <div className="hover:text-white cursor-pointer">Property Management</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Areas We Serve</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-white cursor-pointer">Downtown Dubai</div>
                <div className="hover:text-white cursor-pointer">Dubai Marina</div>
                <div className="hover:text-white cursor-pointer">Palm Jumeirah</div>
                <div className="hover:text-white cursor-pointer">Business Bay</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Palm Gate Real Estate. All rights reserved. | Dubai, UAE</p>
          </div>
        </div>
      </footer>
    </div>
  );
}