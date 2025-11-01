import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RxCross2 } from 'react-icons/rx';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function OrderSuccess() {
  const items = useSelector((state) => state.Card) || [];
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    pincode: '',
    contact: '',
  });

  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);
  const deliveryfee = 20;
  const taxes = +(subtotal * 0.5 / 100).toFixed(2);
  const total = Math.floor(subtotal + deliveryfee + taxes);

  if (items.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl text-gray-500 font-semibold">Your Cart is Empty</h2>
      </div>
    );
  }

  // Step 1: When user clicks "Confirm Order"
  const handleConfirmOrder = () => {
    toast.info('Please fill your delivery details to proceed.');
    setShowForm(true);
  };

  // Step 2: Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Step 3: Submit final form
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, address, pincode, contact } = formData;

    if (!name || !email || !address || !pincode || !contact) {
      toast.error('Please fill in all fields!');
      return;
    }

    // Create order object
    const order = {
      id: Date.now(),
      customer: { name, email, address, pincode, contact },
      items,
      total,
      date: new Date().toLocaleString(),
    };

    // Get existing orders from localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders')) || [];
    existingOrders.push(order);

    // Save updated order list
    localStorage.setItem('orders', JSON.stringify(existingOrders));

    toast.success('Order Placed Successfully!');
    setTimeout(() => {
      navigate('/home');
    }, 2500);
  };

  return (
    <div className="bg-slate-200 min-h-screen p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-500">Order Summary</h1>
        <RxCross2
          className="w-6 h-6 cursor-pointer text-gray-600 hover:text-red-500"
          onClick={() => navigate(-1)}
        />
      </header>

      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 border-b pb-2">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
            <div className="flex flex-col flex-1">
              <span className="text-lg font-semibold">{item.name}</span>
              <span className="text-green-500">
                Rs {item.price} x {item.qty}
              </span>
            </div>
            <div className="text-lg font-bold text-gray-700">Rs {item.price * item.qty}-/</div>
          </div>
        ))}

        <div className="mt-4 border-t pt-4 flex flex-col gap-2">
          <div className="flex justify-between">
            <span className="font-semibold">Subtotal:</span>
            <span className="text-green-500 font-semibold">Rs {subtotal}-/</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Delivery:</span>
            <span className="text-green-500 font-semibold">Rs {deliveryfee}-/</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Taxes:</span>
            <span className="text-green-500 font-semibold">Rs {taxes}-/</span>
          </div>
          <div className="flex justify-between mt-2 text-xl font-bold text-gray-700">
            <span>Total:</span>
            <span className="text-green-500">Rs {total}-/</span>
          </div>
        </div>

        {!showForm && (
          <button
            className="w-full mt-6 p-3 rounded-lg text-white bg-green-500 hover:bg-green-600 transition-all font-semibold"
            onClick={handleConfirmOrder}
          >
            Confirm Order
          </button>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-4 bg-slate-100 p-5 rounded-xl shadow-inner"
          >
            <h2 className="text-xl font-bold text-green-600 mb-2">Delivery Details</h2>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="p-2 border rounded-md focus:outline-green-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="p-2 border rounded-md focus:outline-green-400"
            />

            <textarea
              name="address"
              placeholder="Full Address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className="p-2 border rounded-md focus:outline-green-400 resize-none"
            ></textarea>

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="p-2 border rounded-md focus:outline-green-400"
            />

            <input
              type="text"
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
              className="p-2 border rounded-md focus:outline-green-400"
            />

            <button
              type="submit"
              className="w-full mt-2 p-3 rounded-lg text-white bg-green-500 hover:bg-green-600 transition-all font-semibold"
            >
              Submit Order
            </button>
          </form>
        )}
      </div>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default OrderSuccess;
