/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaChair, FaClock, FaCalendarDay, FaUser, FaEnvelope, FaPhone, FaPeopleArrows, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

function BookTable() {
  const [tables, setTables] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 1,
    duration: 2, // hours
  });
  const [showTimeSlots, setShowTimeSlots] = useState(false);

  // Initialize tables with chairs
  useEffect(() => {
    const initialTables = Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      booked: false,
      name: "",
      email: "",
      phone: "",
      guests: 0,
      bookingTime: null,
      bookingDate: null,
      duration: 0,
      chairs: [
        { id: 1, available: true },
        { id: 2, available: true },
        { id: 3, available: true },
        { id: 4, available: true },
      ],
      totalChairs: 4,
      maxCapacity: 6,
      position: getTablePosition(i + 1),
    }));
    setTables(initialTables);

    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const validBookings = storedBookings.filter(booking => {
      // Check if booking is still valid (not expired)
      if (booking.bookingTime) {
        const bookingDateTime = new Date(booking.bookingTime);
        const now = new Date();
        const bookingEndTime = new Date(bookingDateTime.getTime() + (booking.duration * 60 * 60 * 1000));
        return now < bookingEndTime && booking.bookingDate === getTodayDate();
      }
      return false;
    });
    
    setBookings(validBookings);
    localStorage.setItem('bookings', JSON.stringify(validBookings));

    // Update tables with valid bookings
    const updatedTables = initialTables.map(table => {
      const booking = validBookings.find(b => b.tableId === table.id);
      if (booking) {
        // Update chairs based on guests
        const updatedChairs = table.chairs.map((chair, index) => ({
          ...chair,
          available: index >= booking.guests
        }));
        
        return {
          ...table,
          booked: true,
          name: booking.name,
          email: booking.email,
          phone: booking.phone,
          guests: booking.guests,
          bookingTime: booking.bookingTime,
          bookingDate: booking.bookingDate,
          duration: booking.duration,
          chairs: updatedChairs,
        };
      }
      return table;
    });
    setTables(updatedTables);

    // Check for expired bookings every minute
    const interval = setInterval(checkExpiredBookings, 60000);
    return () => clearInterval(interval);
  }, []);

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0]; // YYYY-MM-DD format
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toISOString();
  };

  const getTablePosition = (tableId) => {
    const positions = [
      'near-window', 'center', 'near-entrance', 'corner',
      'near-kitchen', 'outdoor', 'private-booth', 'bar-side',
      'family-section', 'romantic-corner', 'group-area', 'vip-section'
    ];
    return positions[tableId - 1] || 'center';
  };

  const checkExpiredBookings = () => {
    const now = new Date();
    const updatedBookings = bookings.filter(booking => {
      if (booking.bookingTime) {
        const bookingDateTime = new Date(booking.bookingTime);
        const bookingEndTime = new Date(bookingDateTime.getTime() + (booking.duration * 60 * 60 * 1000));
        return now < bookingEndTime;
      }
      return false;
    });

    if (updatedBookings.length !== bookings.length) {
      setBookings(updatedBookings);
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));

      // Update tables
      const updatedTables = tables.map(table => {
        const booking = updatedBookings.find(b => b.tableId === table.id);
        if (!booking) {
          return {
            ...table,
            booked: false,
            name: "",
            email: "",
            phone: "",
            guests: 0,
            bookingTime: null,
            bookingDate: null,
            duration: 0,
            chairs: table.chairs.map(chair => ({ ...chair, available: true })),
          };
        }
        return table;
      });
      setTables(updatedTables);

      toast.info("Expired bookings have been cleared automatically");
    }
  };

  const handleBookingClick = (tableId) => {
    const table = tables.find(t => t.id === tableId);
    if (table.booked) {
      toast.error(`Table ${tableId} is already booked!`);
      return;
    }
    setSelectedTable(tableId);
    setBookingForm({
      name: '',
      email: '',
      phone: '',
      guests: 1,
      duration: 2,
    });
    setShowBookingModal(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!selectedTable) return;

    const { name, email, phone, guests, duration } = bookingForm;
    
    if (!name || !email || !phone) {
      toast.error("Please fill in all required fields!");
      return;
    }

    if (guests < 1 || guests > tables.find(t => t.id === selectedTable).maxCapacity) {
      toast.error(`Please select between 1 and ${tables.find(t => t.id === selectedTable).maxCapacity} guests!`);
      return;
    }

    const bookingTime = getCurrentTime();
    const bookingDate = getTodayDate();

    const newBooking = {
      tableId: selectedTable,
      name,
      email,
      phone,
      guests,
      bookingTime,
      bookingDate,
      duration,
    };

    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));

    // Update table with booking info
    const updatedTables = tables.map(table => {
      if (table.id === selectedTable) {
        // Update chairs based on guests
        const updatedChairs = table.chairs.map((chair, index) => ({
          ...chair,
          available: index >= guests
        }));
        
        return {
          ...table,
          booked: true,
          name,
          email,
          phone,
          guests,
          bookingTime,
          bookingDate,
          duration,
          chairs: updatedChairs,
        };
      }
      return table;
    });
    setTables(updatedTables);

    setShowBookingModal(false);
    toast.success(`Table ${selectedTable} booked successfully for ${duration} hours!`);
  };

  const handleCancel = (tableId) => {
    const updatedBookings = bookings.filter(b => b.tableId !== tableId);
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));

    const updatedTables = tables.map(table => {
      if (table.id === tableId) {
        return {
          ...table,
          booked: false,
          name: "",
          email: "",
          phone: "",
          guests: 0,
          bookingTime: null,
          bookingDate: null,
          duration: 0,
          chairs: table.chairs.map(chair => ({ ...chair, available: true })),
        };
      }
      return table;
    });
    setTables(updatedTables);

    toast.success(`Booking for Table ${tableId} has been cancelled!`);
  };

  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    for (let i = 0; i < 8; i++) {
      const time = new Date(now.getTime() + (i * 60 * 60 * 1000));
      slots.push(time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
    return slots;
  };

  const getRemainingTime = (bookingTime, duration) => {
    if (!bookingTime) return null;
    const bookingDateTime = new Date(bookingTime);
    const bookingEndTime = new Date(bookingDateTime.getTime() + (duration * 60 * 60 * 1000));
    const now = new Date();
    const diffMs = bookingEndTime - now;
    
    if (diffMs <= 0) return "Expired";
    
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${diffHours}h ${diffMinutes}m`;
  };

  const getAvailableTables = () => {
    return tables.filter(table => !table.booked).length;
  };

  const getOccupiedChairs = () => {
    return tables.reduce((total, table) => {
      if (table.booked) {
        return total + table.guests;
      }
      return total;
    }, 0);
  };

  const getTotalChairs = () => {
    return tables.reduce((total, table) => total + table.totalChairs, 0);
  };

  return (
    <div className='bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen py-10 px-4'>
      {/* Header */}
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-10'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-800 mb-4'>
            Restaurant Table Booking
          </h1>
          <p className='text-gray-600 text-lg'>
            Book your perfect table for today - {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        {/* Statistics Dashboard */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-10'>
          <div className='bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow'>
            <div className='flex items-center justify-center mb-3'>
              <FaChair className='text-3xl text-green-500' />
            </div>
            <h3 className='text-2xl font-bold text-gray-800'>{getAvailableTables()}</h3>
            <p className='text-gray-600'>Available Tables</p>
          </div>
          
          <div className='bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow'>
            <div className='flex items-center justify-center mb-3'>
              <FaPeopleArrows className='text-3xl text-blue-500' />
            </div>
            <h3 className='text-2xl font-bold text-gray-800'>{getOccupiedChairs()}/{getTotalChairs()}</h3>
            <p className='text-gray-600'>Chairs Occupied</p>
          </div>
          
          <div className='bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow'>
            <div className='flex items-center justify-center mb-3'>
              <FaCalendarDay className='text-3xl text-purple-500' />
            </div>
            <h3 className='text-2xl font-bold text-gray-800'>Today Only</h3>
            <p className='text-gray-600'>All Bookings</p>
          </div>
          
          <div className='bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow'>
            <div className='flex items-center justify-center mb-3'>
              <FaClock className='text-3xl text-orange-500' />
            </div>
            <h3 className='text-2xl font-bold text-gray-800'>Auto-expire</h3>
            <p className='text-gray-600'>Time-based Release</p>
          </div>
        </div>

        {/* Tables Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
          {tables.map(table => (
            <div
              key={table.id}
              className={`rounded-2xl shadow-xl transition-all duration-300 transform hover:scale-[1.02] ${
                table.booked 
                  ? 'bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200' 
                  : 'bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-200 hover:border-green-300 cursor-pointer'
              }`}
            >
              {/* Table Header */}
              <div className={`p-6 rounded-t-2xl ${table.booked ? 'bg-red-500' : 'bg-green-500'}`}>
                <div className='flex justify-between items-center'>
                  <div>
                    <h3 className='text-2xl font-bold text-white'>Table {table.id}</h3>
                    <p className='text-green-100 text-sm'>{table.position.replace('-', ' ').toUpperCase()}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${table.booked ? 'bg-red-600' : 'bg-green-600'}`}>
                    <span className='text-white text-sm font-semibold'>
                      {table.booked ? 'BOOKED' : 'AVAILABLE'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Table Body */}
              <div className='p-6'>
                {/* Chairs Visualization */}
                <div className='mb-6'>
                  <div className='flex justify-between items-center mb-3'>
                    <span className='text-gray-700 font-medium flex items-center gap-2'>
                      <FaChair /> Chairs: {table.guests}/{table.totalChairs}
                    </span>
                    <span className='text-sm text-gray-600'>Max: {table.maxCapacity}</span>
                  </div>
                  <div className='grid grid-cols-2 gap-2'>
                    {table.chairs.map(chair => (
                      <div
                        key={chair.id}
                        className={`p-3 rounded-lg text-center transition-all ${
                          chair.available 
                            ? 'bg-green-100 text-green-800 border border-green-200' 
                            : 'bg-red-100 text-red-800 border border-red-200'
                        }`}
                      >
                        <FaChair className={`mx-auto ${chair.available ? 'text-green-500' : 'text-red-500'}`} />
                        <span className='text-xs mt-1 block'>
                          {chair.available ? 'Available' : 'Occupied'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Booking Info */}
                {table.booked && (
                  <div className='space-y-3 mb-6'>
                    <div className='bg-white p-4 rounded-xl shadow-sm'>
                      <div className='flex items-center gap-2 mb-2'>
                        <FaUser className='text-gray-500' />
                        <span className='font-medium text-gray-700'>{table.name}</span>
                      </div>
                      <div className='flex items-center gap-2 mb-2'>
                        <FaEnvelope className='text-gray-500' />
                        <span className='text-sm text-gray-600'>{table.email}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <FaPhone className='text-gray-500' />
                        <span className='text-sm text-gray-600'>{table.phone}</span>
                      </div>
                    </div>
                    
                    <div className='grid grid-cols-2 gap-3'>
                      <div className='bg-blue-50 p-3 rounded-lg'>
                        <div className='flex items-center gap-2 mb-1'>
                          <FaClock className='text-blue-500' />
                          <span className='text-sm font-medium text-blue-700'>Duration</span>
                        </div>
                        <span className='text-lg font-bold text-blue-800'>{table.duration}h</span>
                      </div>
                      
                      <div className='bg-orange-50 p-3 rounded-lg'>
                        <div className='flex items-center gap-2 mb-1'>
                          <FaClock className='text-orange-500' />
                          <span className='text-sm font-medium text-orange-700'>Time Left</span>
                        </div>
                        <span className='text-lg font-bold text-orange-800'>
                          {getRemainingTime(table.bookingTime, table.duration)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div className='mt-6'>
                  {table.booked ? (
                    <button
                      onClick={() => handleCancel(table.id)}
                      className='w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2'
                    >
                      <FaTimesCircle />
                      Cancel Booking
                    </button>
                  ) : (
                    <button
                      onClick={() => handleBookingClick(table.id)}
                      className='w-full py-3 px-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2'
                    >
                      <FaCheckCircle />
                      Book This Table
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className='mt-12 bg-white rounded-2xl shadow-lg p-6'>
          <h3 className='text-xl font-bold text-gray-800 mb-4'>Legend & Information</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            <div className='flex items-center gap-3'>
              <div className='w-4 h-4 rounded-full bg-green-500'></div>
              <span className='text-gray-700'>Available Table</span>
            </div>
            <div className='flex items-center gap-3'>
              <div className='w-4 h-4 rounded-full bg-red-500'></div>
              <span className='text-gray-700'>Booked Table</span>
            </div>
            <div className='flex items-center gap-3'>
              <div className='w-4 h-4 rounded-full bg-green-200'></div>
              <span className='text-gray-700'>Available Chair</span>
            </div>
            <div className='flex items-center gap-3'>
              <div className='w-4 h-4 rounded-full bg-red-200'></div>
              <span className='text-gray-700'>Occupied Chair</span>
            </div>
          </div>
          <div className='mt-4 text-sm text-gray-600'>
            <p>• All bookings are for today only and will automatically expire after the selected duration.</p>
            <p>• Tables are released automatically when booking time expires.</p>
            <p>• Each table has a maximum capacity of {tables[0]?.maxCapacity || 6} guests.</p>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedTable && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Book Table {selectedTable}</h3>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleBookingSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Full Name *</label>
                    <input
                      type="text"
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Email *</label>
                    <input
                      type="email"
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Phone Number *</label>
                    <input
                      type="tel"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Number of Guests *</label>
                      <select
                        value={bookingForm.guests}
                        onChange={(e) => setBookingForm({...bookingForm, guests: parseInt(e.target.value)})}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        {[1, 2, 3, 4, 5, 6].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'guest' : 'guests'}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Duration (hours) *</label>
                      <select
                        value={bookingForm.duration}
                        onChange={(e) => setBookingForm({...bookingForm, duration: parseInt(e.target.value)})}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value={1}>1 hour</option>
                        <option value={2}>2 hours</option>
                        <option value={3}>3 hours</option>
                        <option value={4}>4 hours</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className='mt-2 text-sm text-gray-600'>
                    <p>• Booking will be active for {bookingForm.duration} hours</p>
                    <p>• Table will auto-release after {bookingForm.duration} hours</p>
                    <p>• Date: {new Date().toLocaleDateString()}</p>
                  </div>
                </div>
                
                <div className="mt-8 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 py-3 px-4 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default BookTable;