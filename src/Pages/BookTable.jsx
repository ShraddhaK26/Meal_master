import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function BookTable() {
  const [tables, setTables] = useState([]);
  const [bookings, setBookings] = useState([]);

  // Initialize tables and load bookings
  useEffect(() => {
    const initialTables = Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      booked: false,
      name: "",
      email: ""
    }));
    setTables(initialTables);

    const storedBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    setBookings(storedBookings);

    if (storedBookings.length > 0) {
      const updatedTables = initialTables.map(table => {
        const booking = storedBookings.find(b => b.tableId === table.id);
        return booking
          ? { ...table, booked: true, name: booking.name, email: booking.email }
          : table;
      });
      setTables(updatedTables);
    }
  }, []);

  // Book a table
  const handleBooking = (tableId) => {
    const table = tables.find(t => t.id === tableId);
    if (table.booked) {
      toast.error(`Table ${tableId} is already booked!`);
      return;
    }

    const name = prompt("Enter your name:");
    const email = prompt("Enter your email:");

    if (!name || !email) {
      toast.error("Booking cancelled. Name and email are required.");
      return;
    }

    const newBooking = { tableId, name, email };
    const updatedBookings = [...bookings, newBooking];
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    setBookings(updatedBookings);

    const updatedTables = tables.map(t =>
      t.id === tableId ? { ...t, booked: true, name, email } : t
    );
    setTables(updatedTables);

    toast.success(`Table ${tableId} booked successfully!`);
  };

  // Cancel a booking
  const handleCancel = (tableId) => {
    const updatedBookings = bookings.filter(b => b.tableId !== tableId);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    setBookings(updatedBookings);

    const updatedTables = tables.map(t =>
      t.id === tableId ? { ...t, booked: false, name: "", email: "" } : t
    );
    setTables(updatedTables);

    toast.success(`Booking for Table ${tableId} cancelled!`);
  };

  return (
    <div className='bg-slate-200 min-h-screen flex flex-col items-center py-10'>
      <h2 className='text-3xl font-bold text-green-500 mb-8'>Book a Table</h2>
      <div className='grid grid-cols-2 md:grid-cols-5 gap-6'>
        {tables.map(table => (
          <div
            key={table.id}
            className={`flex flex-col items-center justify-center p-6 rounded-xl shadow-md w-48 h-48 ${
              table.booked ? 'bg-red-200' : 'bg-green-200 cursor-pointer hover:bg-green-300'
            }`}
          >
            <span className='text-xl font-semibold mb-2'>Table {table.id}</span>

            {table.booked ? (
              <>
                <p className='text-sm font-medium text-gray-700'>
                  <strong>Name:</strong> {table.name}
                </p>
                <p className='text-sm text-gray-600 mb-2'>
                  <strong>Email:</strong> {table.email}
                </p>
                <button
                  className='px-4 py-2 rounded-md bg-gray-600 text-white font-semibold hover:bg-gray-700'
                  onClick={() => handleCancel(table.id)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                className='px-4 py-2 rounded-md bg-green-500 text-white font-semibold hover:bg-green-600'
                onClick={() => handleBooking(table.id)}
              >
                Book Table
              </button>
            )}
          </div>
        ))}
      </div>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default BookTable;
