// Contacts.jsx
import React, { useState } from 'react';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Form submitted:', formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (id) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Hero Section with Background Image */}
      <div 
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
            Let's <span className="text-blue-400">Connect</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Have questions? We have answers. Reach out to our team for personalized assistance.
          </p>
          
          {/* Animated Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {[
              { value: '24/7', label: 'Support Available', icon: '⏰' },
              { value: '< 2h', label: 'Response Time', icon: '⚡' },
              { value: '98%', label: 'Satisfaction Rate', icon: '⭐' },
              { value: '500+', label: 'Happy Clients', icon: '👥' }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Contact Form with Image Background */}
          <div 
            className="rounded-3xl overflow-hidden shadow-2xl"
            style={{
              backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.9), rgba(30, 64, 175, 0.9)), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="p-8 md:p-12">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">Send a Message</h2>
                  <p className="text-blue-200">We'll get back to you ASAP</p>
                </div>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-500/20 backdrop-blur-sm rounded-xl border border-green-500/30 flex items-center space-x-3 animate-pulse">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Message Sent!</p>
                    <p className="text-green-200 text-sm">We'll contact you within 2 hours.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-blue-200 mb-2 group-focus-within:text-white transition-colors">
                      Your Name *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 group-focus-within:text-white transition-colors">
                        👤
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border-2 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-all duration-300 ${
                          errors.name ? 'border-red-400' : 'border-white/20'
                        }`}
                        placeholder="Shraddha"
                      />
                    </div>
                    {errors.name && (
                      <p className="mt-2 text-sm text-red-300 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="group">
                    <label className="block text-sm font-medium text-blue-200 mb-2 group-focus-within:text-white transition-colors">
                      Email Address *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 group-focus-within:text-white transition-colors">
                        ✉️
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border-2 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-all duration-300 ${
                          errors.email ? 'border-red-400' : 'border-white/20'
                        }`}
                        placeholder="abc@example.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-2 text-sm text-red-300 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-blue-200 mb-2 group-focus-within:text-white transition-colors">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 group-focus-within:text-white transition-colors">
                      📱
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border-2 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-all duration-300 ${
                        errors.phone ? 'border-red-400' : 'border-white/20'
                      }`}
                      placeholder="+91 7569865696"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-2 text-sm text-red-300 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-blue-200 mb-2 group-focus-within:text-white transition-colors">
                    Subject *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 group-focus-within:text-white transition-colors">
                      📝
                    </div>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border-2 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-all duration-300 ${
                        errors.subject ? 'border-red-400' : 'border-white/20'
                      }`}
                      placeholder="How can we help you?"
                    />
                  </div>
                  {errors.subject && (
                    <p className="mt-2 text-sm text-red-300 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-blue-200 mb-2 group-focus-within:text-white transition-colors">
                    Your Message *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-4 text-blue-300 group-focus-within:text-white transition-colors">
                      💬
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className={`w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border-2 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-all duration-300 resize-none ${
                        errors.message ? 'border-red-400' : 'border-white/20'
                      }`}
                      placeholder="Tell us about your project or inquiry..."
                    ></textarea>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    {errors.message ? (
                      <p className="text-sm text-red-300 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.message}
                      </p>
                    ) : (
                      <p className="text-sm text-blue-300">
                        {formData.message.length}/500 characters
                      </p>
                    )}
                    <p className="text-sm text-blue-200">
                      Required fields *
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-white to-blue-100 text-blue-900 font-bold py-4 px-6 rounded-xl hover:from-blue-100 hover:to-white focus:outline-none focus:ring-4 focus:ring-white/50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-6 w-6 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending Your Message...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      <span>Send Message Now</span>
                      <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Contact Information with Visual Elements */}
          <div className="space-y-8">
            
            {/* Contact Cards with Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Visit Our Office',
                  description: 'Schedule a personal visit',
                  image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                  icon: '🏢',
                  color: 'from-purple-600 to-pink-600',
                  details: ['123 Tech Street', 'Innovation City', 'Open 9AM-6PM']
                },
                {
                  title: 'Call Support',
                  description: 'Available 24/7 for emergencies',
                  image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                  icon: '📞',
                  color: 'from-blue-600 to-cyan-600',
                  details: ['+1 (555) 123-4567', 'support@datachels.com', 'Press 1 for Sales']
                }
              ].map((card, index) => (
                <div 
                  key={index} 
                  className="group relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-all duration-500"
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${card.image})` }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
                  <div className="relative p-6 text-white">
                    <div className="flex items-center mb-4">
                      <div className="text-3xl mr-3">{card.icon}</div>
                      <div>
                        <h3 className="text-xl font-bold">{card.title}</h3>
                        <p className="text-sm opacity-90">{card.description}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {card.details.map((detail, i) => (
                        <li key={i} className="flex items-center text-sm">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <button className="mt-6 w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 transform group-hover:translate-y-[-2px]">
                      Learn More →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Team Availability */}
            <div 
              className="rounded-2xl p-8 shadow-2xl"
              style={{
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)), url('https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Team Availability</h3>
              <div className="space-y-4">
                {[
                  { team: 'Technical Support', status: 'Online', color: 'bg-green-500', members: '12 experts online' },
                  { team: 'Sales Team', status: 'Available', color: 'bg-green-400', members: '8 agents ready' },
                  { team: 'Billing Department', status: 'Busy', color: 'bg-yellow-500', members: 'Wait time: 5 min' },
                  { team: 'Emergency Support', status: '24/7', color: 'bg-red-500', members: 'Immediate response' }
                ].map((team, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white/50 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3 ${team.color} animate-pulse`} />
                      <div>
                        <div className="font-semibold text-gray-800">{team.team}</div>
                        <div className="text-sm text-gray-600">{team.members}</div>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                      {team.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Map */}
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6">
                <h3 className="text-2xl font-bold text-white mb-4">Global Offices</h3>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  {/* World Map Background */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-30"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')` }}
                  />
                  
                  {/* Location Markers */}
                  <div className="relative h-full flex items-center justify-center">
                    {[
                      { city: 'New York', top: '30%', left: '25%' },
                      { city: 'London', top: '35%', left: '48%' },
                      { city: 'Dubai', top: '45%', left: '58%' },
                      { city: 'Singapore', top: '60%', left: '70%' },
                      { city: 'Sydney', top: '75%', left: '85%' }
                    ].map((location, index) => (
                      <div 
                        key={index}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                        style={{ top: location.top, left: location.left }}
                      >
                        <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping" />
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-125 transition-transform">
                          <div className="w-3 h-3 bg-blue-600 rounded-full" />
                        </div>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {location.city}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
                  {['New York', 'London', 'Dubai', 'Singapore', 'Sydney'].map((city, index) => (
                    <div key={index} className="text-center">
                      <div className="text-sm text-gray-300">{city}</div>
                      <div className="text-xs text-gray-400">UTC+{index}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Section */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Trusted By Industry Leaders</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i}
                className="w-32 h-20 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center transform hover:scale-110 hover:opacity-100 transition-all duration-300"
              >
                <div className="text-white font-bold text-lg">LOGO {i}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;