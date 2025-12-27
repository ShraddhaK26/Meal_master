import React, { useState } from 'react';


const AboutUs = () => {
  const [activeTab, setActiveTab] = useState('about');

  const foodImages = [
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  ];

  const team = [
    {
      name: "Chef Rajesh",
      role: "Head Chef",
      img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Priya Patel",
      role: "Pastry Chef",
      img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Amit Verma",
      role: "Sous Chef",
      img: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
   
      
      {/* Hero Section */}
      <div className="relative h-30 bg-gradient-to-r from-green-600 to-green-800">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-4xl font-bold mb-2">About Meal Master</h1>
          <p className="text-xl">Where taste meets excellence</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex justify-center space-x-4 mt-6">
        <button 
          className={`px-4 py-2 rounded ${activeTab === 'about' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('about')}
        >
          About Us
        </button>
        <button 
          className={`px-4 py-2 rounded ${activeTab === 'team' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('team')}
        >
          Our Team
        </button>
        <button 
          className={`px-4 py-2 rounded ${activeTab === 'gallery' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('gallery')}
        >
          Gallery
        </button>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        
        {activeTab === 'about' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-gray-600 mb-4">
                  Welcome to <span className="font-bold text-green-600">Meal Master</span>, where culinary excellence meets warm hospitality. 
                  Founded in 2023, we started with a simple mission: to deliver exceptional dining experiences.
                </p>
                <p className="text-gray-600 mb-4">
                  Our chefs combine traditional recipes with modern techniques, using only the freshest 
                  ingredients sourced from local farmers and trusted suppliers.
                </p>
                <p className="text-gray-600">
                  At Meal Master, we believe every meal should be a memorable experience. Whether you're 
                  dining with us or ordering for delivery, we strive to exceed your expectations.
                </p>
                
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded">
                    <h3 className="text-2xl font-bold text-green-600">5000+</h3>
                    <p className="text-gray-600">Happy Customers</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded">
                    <h3 className="text-2xl font-bold text-green-600">50+</h3>
                    <p className="text-gray-600">Menu Items</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded">
                    <h3 className="text-2xl font-bold text-green-600">100+</h3>
                    <p className="text-gray-600">5-Star Reviews</p>
                  </div>
                </div>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Restaurant Interior"
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Meet Our Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <img 
                    src={member.img} 
                    alt={member.name}
                    className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-green-500 shadow-md"
                  />
                  <h3 className="text-xl font-bold mt-4">{member.name}</h3>
                  <p className="text-green-600 font-semibold">{member.role}</p>
                  <p className="text-gray-600 mt-2">
                    Passionate about creating culinary masterpieces that delight our guests.
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-6 bg-green-50 rounded-lg">
              <h3 className="text-2xl font-bold text-center mb-4">Our Values</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">🥗</span>
                  <div>
                    <h4 className="font-bold text-gray-800">Fresh Ingredients</h4>
                    <p className="text-gray-600">Daily sourced from local markets</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">❤️</span>
                  <div>
                    <h4 className="font-bold text-gray-800">Made with Love</h4>
                    <p className="text-gray-600">Every dish prepared with care</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">👨‍🍳</span>
                  <div>
                    <h4 className="font-bold text-gray-800">Expert Chefs</h4>
                    <p className="text-gray-600">10+ years of experience</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">🌱</span>
                  <div>
                    <h4 className="font-bold text-gray-800">Eco-Friendly</h4>
                    <p className="text-gray-600">Sustainable cooking practices</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Food Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {foodImages.map((img, index) => (
                <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <img 
                    src={img} 
                    alt={`Food ${index + 1}`}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact Info */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Visit Us</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="text-3xl mb-2">📍</div>
              <h3 className="font-bold text-gray-800">Location</h3>
              <p className="text-gray-600">123 Food Street, Kolhapur</p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">⏰</div>
              <h3 className="font-bold text-gray-800">Opening Hours</h3>
              <p className="text-gray-600">10 AM - 11 PM Daily</p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">📞</div>
              <h3 className="font-bold text-gray-800">Contact</h3>
              <p className="text-gray-600">+91 98765 43210</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition">
              Book a Table
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutUs;