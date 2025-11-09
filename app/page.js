"use client"
import React, { useState } from 'react';
import { Mail } from 'lucide-react';

const VFilmsHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form validation
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length === 10;
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setFormStatus({ type: 'error', message: 'Name is required' });
      return false;
    }
    if (!formData.email.trim()) {
      setFormStatus({ type: 'error', message: 'Email is required' });
      return false;
    }
    if (!validateEmail(formData.email)) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email' });
      return false;
    }
    if (!formData.phone.trim()) {
      setFormStatus({ type: 'error', message: 'Phone number is required' });
      return false;
    }
    if (!validatePhone(formData.phone)) {
      setFormStatus({ type: 'error', message: 'Phone number must be exactly 10 digits' });
      return false;
    }
    if (!formData.message.trim()) {
      setFormStatus({ type: 'error', message: 'Message is required' });
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    setFormStatus({ type: '', message: '' });

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus({ type: 'success', message: 'Form Submitted' });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setFormStatus({ type: 'error', message: 'Failed to submit form. Please try again.' });
      }
    } catch (error) {
      setFormStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormStatus({ type: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#FFF5F0]">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-[#FFF5F0] border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="VFilms.png" alt="V Films" className="h-8 md:h-10" />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="font-instrument text-gray-700 hover:text-orange-500 transition">Services</a>
              <a href="#team" className="font-instrument text-gray-700 hover:text-orange-500 transition">About Team</a>
              <a href="#about" className="font-instrument text-gray-700 hover:text-orange-500 transition">Our Story</a>
              <a href="#varnan" className="font-instrument text-gray-700 hover:text-orange-500 transition">Varnan</a>
              <button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="bg-orange-500 text-white px-6 py-2 rounded-full font-instrument hover:bg-orange-600 transition flex items-center gap-2"
              >
                Let's Talk <Mail size={18} />
              </button>
            </div>

            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              <button className="text-blue-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <img src="Menu.png" alt="Menu" className="h-8 w-8" />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <a href="#services" className="block py-2 font-instrument text-gray-700">Services</a>
              <a href="#stories" className="block py-2 font-instrument text-gray-700">Their Stories</a>
              <a href="#about" className="block py-2 font-instrument text-gray-700">Our Story</a>
              <a href="#varnan" className="block py-2 font-instrument text-gray-700">Varnan</a>
              <button className="mt-2 bg-orange-500 text-white px-6 py-2 rounded-full font-instrument w-full">
                Let's Talk
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id='varnan' className="relative min-h-screen flex items-center justify-center px-4 py-20 bg-[url('/BG.png')] bg-cover bg-center bg-no-repeat">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Left Side - Logo with Mandala */}
          <div className="relative flex justify-center">
            <div className="relative">
              <img src="HeroMandala.png" alt="Mandala" className="w-full max-w-md" />
              <div className="absolute inset-0 flex items-center justify-center">
                <img src="VFilms.png" alt="V Films Logo" className="w-3/4" />
              </div>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="text-center md:text-left space-y-6">
            <h1 className="font-island text-5xl md:text-6xl lg:text-7xl text-[#0F3255] leading-tight">
              Varnan is where stories find their voice and form
            </h1>
            <p className="font-halant text-2xl md:text-3xl text-[#F15D2B]">
              Films . Brands . Art
            </p>
            <div className="font-instrument text-[#252729] space-y-4 max-w-xl">
              <p>Since 2009, V've been telling stories – stories of people, their journeys, and the places that shape them.</p>
              <p>Some begin in polished boardrooms, others in humble village squares. But every story starts the same way – by listening with intention. V believes it takes trust, patience, and an eye for the unseen to capture what truly matters.</p>
              <p>V doesn't just tell stories – V honors them.</p>
            </div>
          </div>
        </div>
      </section>

      <div className='h-1 bg-slate-500 w-full md:w-1/2 md:ml-auto'></div>

      {/* About Team Section - FULLY RESPONSIVE */}
      <section id="team" className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">

            {/* Left Side - Text and Stats */}
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-4 mt-28 md:space-y-6">
                <h2 className="font-halant text-xl sm:text-2xl md:text-3xl text-gray-800 leading-relaxed text-center lg:text-left">
                  A montage of familiar faces and names.
                </h2>

                <div className="font-instrument text-gray-700 space-y-2 text-center text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                  <p>Some stories come from the biggest names.</p>
                  <p>Others begin with bold, rising voices.</p>
                  <p>We've been fortunate to walk alongside both - listening, creating, and building stories that matter.</p>
                </div>
              </div>

              {/* Stats - Sticky Notes - Responsive */}
              <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-2 md:gap-1 pt-4'>
                <img src="Projects.png" alt="85+ Projects" className='w-32 sm:w-36 md:w-40 h-auto' />
                <img src="HappyClients.png" alt="50+ Happy Clients" className='w-32 sm:w-36 md:w-40 h-auto' />
                <img src="Experts.png" alt="10+ Experts" className='w-32 sm:w-36 md:w-40 h-auto' />
              </div>
            </div>

            {/* Right Side - Poetic Text and Brand Logos with Mountain */}
            <div className="relative mt-8 lg:mt-16 space-y-6">
              <div className="text-center lg:text-right px-4 sm:px-0">
                <p className="font-island text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-blue-900 leading-relaxed">
                  Every project is more than just a brief -
                </p>
                <p className="font-island text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-blue-900 leading-relaxed">
                  it's a new chapter waiting to be written.
                </p>
                <p className="font-island text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-blue-900 leading-relaxed">
                  Together, we've crafted tales that inspire,
                </p>
                <p className="font-island text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center text-blue-900 leading-relaxed">
                  connect, and endure.
                </p>
              </div>

              {/* Brand Logos scattered - Responsive positioning */}
              <div className="relative h-48 sm:h-56 md:h-64 mt-8 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm lg:max-w-md">
                  <img src="Semicircle.png" alt="Brands" className="w-full h-auto" />
                </div>

                {/* Mountain Illustration - Responsive */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0">
                  <img src="Mountain.png" alt="Mountain" className="w-48 sm:w-56 md:w-64 h-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className='h-1 bg-slate-500 w-full md:w-1/2'></div>

      {/* Services Section - Fixed background overlap */}
      <section id="services" className="py-12 md:py-20 px-4 bg-[url('/BG.png')] bg-cover bg-center bg-no-repeat">
        <div className="max-w-7xl mx-auto pb-8">
          <h2 className="font-halant text-2xl sm:text-3xl md:text-4xl text-center text-gray-800 mb-4">
            The storyboard reveals the breadth of our craft.
          </h2>
          <img src="slashLine.svg" alt="Line" className='mb-12 md:mb-16 mx-auto w-32 sm:w-40 md:w-48' />

          {/* Service Cards */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {/* Film Production */}
            <div className="relative group">
              <div className="absolute inset-0 bg-purple-300 rounded-lg transform rotate-2"></div>
              <div className="relative bg-white p-4 md:p-6 rounded-lg shadow-lg transform group-hover:-rotate-1 transition">
                <img src="FilmProduction.png" alt="Film Production" className="w-full h-full object-cover rounded-lg mb-4" />
              </div>
            </div>

            {/* Branding */}
            <div className="relative group">
              <div className="absolute inset-0 bg-pink-300 rounded-lg transform -rotate-2"></div>
              <div className="relative bg-white p-4 md:p-6 rounded-lg shadow-lg transform group-hover:rotate-1 transition">
                <img src="Branding.png" alt="Branding" className="w-full h-full object-cover rounded-lg mb-4" />
              </div>
            </div>

            {/* Art Curation */}
            <div className="relative group sm:col-span-2 md:col-span-1">
              <div className="absolute inset-0 bg-blue-200 rounded-lg transform rotate-1"></div>
              <div className="relative bg-white p-4 md:p-6 rounded-lg shadow-lg transform group-hover:-rotate-2 transition">
                <img src="ArtCuration.png" alt="Art Curation" className="w-full h-full object-cover rounded-lg mb-4" />
              </div>
            </div>
          </div>

          {/* Decorative Border */}
          <div className="mt-12 md:mt-16">
            <img src="MandalaBorder.svg" alt="Border" className="w-full h-12 md:h-16 object-cover opacity-40" />
          </div>
        </div>
      </section>

      <div className='h-1 bg-slate-500 w-full md:w-1/2 md:ml-auto'></div>

      {/* Contact Section - Fixed to not show BG.png */}
      <section id="contact" className="py-12 md:py-20 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12">
          <div className="absolute bottom-0 left-0 w-32 sm:w-40 md:w-48 lg:w-64 h-32 sm:h-40 md:h-48 lg:h-64 pointer-events-none">
            <img src="Bottom.png" alt="Decoration" className="w-full h-full" />
          </div>

          {/* Left Side - Message */}
          <div className="relative z-10">
            <div className="space-y-4 md:space-y-6">
              <div className="flex justify-center lg:justify-start">
                <img src="Group.svg" alt="" className="w-64 sm:w-72 md:w-80 h-auto" />
              </div>
              <p className="font-instrument text-gray-700 text-base md:text-lg text-center lg:text-left">
                Whether you have an idea, a question, or simply want to explore how V can work together, V're just a message away.
              </p>

              <p className="font-instrument text-gray-700 text-base md:text-lg text-center lg:text-left">
                Let's catch up over coffee.
                <br />
                Great stories always begin with a good conversation
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="relative z-10">
            <div className="absolute top-0 right-0 w-32 sm:w-40 md:w-48 lg:w-64 h-32 sm:h-40 md:h-48 lg:h-64 pointer-events-none hidden lg:block">
              <img src="Top.png" alt="Decoration" className="w-full h-full" />
            </div>

            <div className="relative border-4 border-orange-500 rounded-lg p-6 md:p-8 bg-white">
              <h2 className="font-island text-3xl md:text-4xl text-blue-900 text-center mb-4 md:mb-6">
                Join the Story
              </h2>
              <p className="font-instrument text-gray-700 text-center mb-6 md:mb-8 text-sm md:text-base">
                Ready to bring your vision to life? Let's talk.
              </p>

              <div className="space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name*"
                  className="w-full px-4 py-3 border text-[#757575] border-gray-300 rounded-lg font-instrument focus:outline-none focus:border-orange-500 text-sm md:text-base"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email*"
                  className="w-full px-4 py-3 border text-[#757575] border-gray-300 rounded-lg font-instrument focus:outline-none focus:border-orange-500 text-sm md:text-base"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  maxLength="10"
                  className="w-full px-4 py-3 border text-[#757575] border-gray-300 rounded-lg font-instrument focus:outline-none focus:border-orange-500 text-sm md:text-base"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message*"
                  rows="4"
                  className="w-full px-4 py-3 border text-[#757575] border-gray-300 rounded-lg font-instrument focus:outline-none focus:border-orange-500 text-sm md:text-base"
                ></textarea>

                {formStatus.message && (
                  <div className={`text-center font-instrument text-sm md:text-base ${formStatus.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {formStatus.message}
                  </div>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-orange-500 text-white px-6 py-3 rounded-full font-instrument hover:bg-orange-600 transition disabled:bg-gray-400 text-sm md:text-base"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs sm:text-sm">
                <a href="mailto:vernita@varnanfilms.co.in" className="text-orange-500 font-instrument break-all">
                  vernita@varnanfilms.co.in
                </a>
                <a href="tel:+919873684567" className="text-orange-500 font-instrument">
                  +91 98736 84567
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Halant:wght@300;400;500;600;700&family=Island+Moments&family=Instrument+Sans:wght@400;500;600;700&display=swap');
        
        .font-halant {
          font-family: 'Halant', serif;
        }
        
        .font-island {
          font-family: 'Island Moments', cursive;
        }
        
        .font-instrument {
          font-family: 'Instrument Sans', sans-serif;
        }
      `}</style>
    </div>
  );
};

export default VFilmsHomepage;
