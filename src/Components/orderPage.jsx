import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function OrderPage() {
  const items = useSelector((state) => state.Card) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    pincode: "",
    contact: "",
    upiId: "",
    cardNumber: "",
    bankName: "",
  });

  useEffect(() => {
    const notification = JSON.parse(
      localStorage.getItem("customerNotification")
    );
    if (notification) {
      toast.error(notification.message);
      localStorage.removeItem("customerNotification");
    }
    
    // Pre-fill user data if available
  //   const userName = localStorage.getItem("userName");
  //   const userEmail = localStorage.getItem("userEmail");
  //   if (userName || userEmail) {
  //     setFormData(prev => ({
  //       ...prev,
  //       name: userName || "",
  //       email: userEmail || ""
  //     }));
  //   }
  }, []);

  // Validation rules
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name.trim())) {
      newErrors.name = "Name can only contain letters and spaces";
    }

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    } else if (formData.address.length < 10) {
      newErrors.address = "Address must be at least 10 characters";
    }

    // Pincode validation
    if (!formData.pincode) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Pincode must be 6 digits";
    }

    // Contact validation
    if (!formData.contact) {
      newErrors.contact = "Contact number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.contact)) {
      newErrors.contact = "Please enter a valid 10-digit mobile number";
    }

    // Payment method validation
    if (!paymentMethod) {
      newErrors.paymentMethod = "Please select a payment method";
    } else {
      // UPI validation
      if (paymentMethod === "upi") {
        if (!formData.upiId) {
          newErrors.upiId = "UPI ID is required";
        } else if (!/^[\w.-]+@[\w]+$/.test(formData.upiId)) {
          newErrors.upiId = "Please enter a valid UPI ID (e.g., name@upi)";
        }
      }

      // Card validation
      if (paymentMethod === "card") {
        if (!formData.cardNumber) {
          newErrors.cardNumber = "Card number is required";
        } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ""))) {
          newErrors.cardNumber = "Please enter a valid 16-digit card number";
        }
      }

      // Net banking validation
      if (paymentMethod === "netbanking" && !formData.bankName) {
        newErrors.bankName = "Please select a bank";
      }
    }

    return newErrors;
  };

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required";
        else if (value.length < 2) error = "Name must be at least 2 characters";
        else if (!/^[A-Za-z\s]+$/.test(value.trim())) error = "Name can only contain letters and spaces";
        break;
      
      case "email":
        if (!value) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Please enter a valid email address";
        break;
      
      case "address":
        if (!value.trim()) error = "Address is required";
        else if (value.length < 10) error = "Address must be at least 10 characters";
        break;
      
      case "pincode":
        if (!value) error = "Pincode is required";
        else if (!/^\d{6}$/.test(value)) error = "Pincode must be 6 digits";
        break;
      
      case "contact":
        if (!value) error = "Contact number is required";
        else if (!/^[6-9]\d{9}$/.test(value)) error = "Please enter a valid 10-digit mobile number";
        break;
      
      case "upiId":
        if (paymentMethod === "upi") {
          if (!value) error = "UPI ID is required";
          else if (!/^[\w.-]+@[\w]+$/.test(value)) error = "Please enter a valid UPI ID";
        }
        break;
      
      case "cardNumber":
        if (paymentMethod === "card") {
          if (!value) error = "Card number is required";
          else if (!/^\d{16}$/.test(value.replace(/\s/g, ""))) error = "Please enter a valid 16-digit card number";
        }
        break;
      
      default:
        break;
    }

    return error;
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
    
    const error = validateField(name, formData[name]);
    setErrors({ ...errors, [name]: error });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Format inputs
    let formattedValue = value;
    if (name === "name") {
      formattedValue = value.replace(/[^A-Za-z\s]/g, "");
    } else if (name === "pincode") {
      formattedValue = value.replace(/\D/g, "").slice(0, 6);
    } else if (name === "contact") {
      formattedValue = value.replace(/\D/g, "").slice(0, 10);
    } else if (name === "cardNumber") {
      formattedValue = value.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ").slice(0, 19);
    }

    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handlePaymentChange = (method) => {
    setPaymentMethod(method);
    // Clear payment-related errors when changing method
    const newErrors = { ...errors };
    delete newErrors.paymentMethod;
    delete newErrors.upiId;
    delete newErrors.cardNumber;
    delete newErrors.bankName;
    setErrors(newErrors);
    
    // Clear payment fields when switching methods
    if (method !== "upi") setFormData(prev => ({ ...prev, upiId: "" }));
    if (method !== "card") setFormData(prev => ({ ...prev, cardNumber: "" }));
    if (method !== "netbanking") setFormData(prev => ({ ...prev, bankName: "" }));
  };

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  const deliveryfee = 20;
  const taxes = +((subtotal * 0.5) / 100).toFixed(2);
  const total = Math.floor(subtotal + deliveryfee + taxes);

  if (items.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-screen gap-4">
        <h2 className="text-2xl text-gray-500 font-semibold">
          Your Cart is Empty
        </h2>
        <button
          onClick={() => navigate("/home")}
          className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  const handleConfirmOrder = () => {
    toast.info("Please fill in your delivery details 📝");
    setShowForm(true);
    // Scroll to form
    setTimeout(() => {
      document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = validateForm();
    setErrors(newErrors);
    
    // Mark all fields as touched
    const allTouched = {};
    Object.keys(formData).forEach(key => {
      allTouched[key] = true;
    });
    allTouched.paymentMethod = true;
    setTouched(allTouched);

    // Check if there are any errors
    if (Object.keys(newErrors).length > 0) {
      toast.error("⚠️ Please fix the errors in the form");
      
      // Scroll to first error
      const firstErrorField = Object.keys(newErrors)[0];
      const errorElement = document.getElementById(firstErrorField);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
        errorElement.focus();
      }
      return;
    }

    // Create order object
    const newOrder = {
      id: `ORD${Date.now()}`,
      status: "pending",
      customer: {
        name: formData.name.trim(),
        email: formData.email,
        address: formData.address.trim(),
        contact: formData.contact,
        pincode: formData.pincode,
      },
      paymentMethod,
      paymentDetails: {
        upiId: formData.upiId,
        cardNumber: formData.cardNumber.replace(/\s/g, ""),
        bankName: formData.bankName,
      },
      items,
      subtotal,
      deliveryfee,
      taxes,
      total,
      date: new Date().toLocaleString(),
      timestamp: Date.now(),
    };

    // Save order to localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...existingOrders, newOrder]));
    
    // Also save to recentOrders for easy access
    const recentOrders = JSON.parse(localStorage.getItem("recentOrders")) || [];
    localStorage.setItem("recentOrders", JSON.stringify([newOrder, ...recentOrders.slice(0, 4)]));

    toast.success("✅ Order Placed Successfully!");

    // Clear cart from Redux
    dispatch({ type: "EMPTY_CART" });
    
    // Clear localStorage cart
    localStorage.removeItem("cart");

    // Redirect to order success page
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="bg-slate-100 min-h-screen p-4 md:p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-green-600">Order Summary</h1>
        <RxCross2
          className="w-6 h-6 cursor-pointer text-gray-600 hover:text-red-500 transition-colors"
          onClick={() => navigate(-1)}
          title="Go Back"
        />
      </header>

      <div className="max-w-4xl mx-auto">
        {/* Cart Items */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Your Items ({items.length})</h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-3 border border-gray-100 rounded-lg hover:bg-gray-50">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-md"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/80x80?text=Food";
                  }}
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-lg font-semibold text-gray-800">{item.name}</span>
                      {item.type && (
                        <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                          item.type === 'veg' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {item.type.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="text-lg font-bold text-green-600">
                      ₹{item.price * item.qty}
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-600">
                      ₹{item.price} × {item.qty}
                    </span>
                    <span className="text-sm text-gray-500">
                      Total: ₹{item.price * item.qty}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Price Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Price Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal ({items.length} items)</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-semibold">₹{deliveryfee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxes (0.5%)</span>
                <span className="font-semibold">₹{taxes.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mt-3 pt-3 border-t border-gray-200">
                <span className="text-xl font-bold text-gray-800">Total Amount</span>
                <span className="text-2xl font-bold text-green-600">₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {!showForm && (
            <button
              className="w-full mt-6 p-3 rounded-lg text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all font-semibold text-lg shadow-md"
              onClick={handleConfirmOrder}
            >
              Proceed to Checkout
            </button>
          )}
        </div>

        {/* Order Form */}
        {showForm && (
          <form
            id="order-form"
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-lg p-4 md:p-6"
          >
            <h2 className="text-2xl font-bold text-green-600 mb-2">Delivery Details</h2>
            <p className="text-gray-600 mb-6">Please fill in your delivery information</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Name */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Shraddha"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.name && touched.name ? "border-red-500" : "border-gray-300"
                  }`}
                  required
                />
                {errors.name && touched.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="shraddha@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.email && touched.email ? "border-red-500" : "border-gray-300"
                  }`}
                  required
                />
                {errors.email && touched.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Contact */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  placeholder="9876543210"
                  value={formData.contact}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.contact && touched.contact ? "border-red-500" : "border-gray-300"
                  }`}
                  required
                />
                {errors.contact && touched.contact && (
                  <p className="text-red-500 text-sm mt-1">{errors.contact}</p>
                )}
              </div>

              {/* Pincode */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Pincode <span className="text-red-500">*</span>
                </label>
                <input
                  id="pincode"
                  name="pincode"
                  type="text"
                  placeholder="560001"
                  value={formData.pincode}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.pincode && touched.pincode ? "border-red-500" : "border-gray-300"
                  }`}
                  required
                  maxLength="6"
                />
                {errors.pincode && touched.pincode && (
                  <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>
                )}
              </div>

              {/* Address - Full width */}
              <div className="md:col-span-2 space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="Full address with landmark, street, city"
                  value={formData.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows="3"
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    errors.address && touched.address ? "border-red-500" : "border-gray-300"
                  }`}
                  required
                />
                {errors.address && touched.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>
            </div>

            {/* Payment Method */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-green-600 mb-4">Payment Method</h2>
              {errors.paymentMethod && touched.paymentMethod && (
                <p className="text-red-500 text-sm mb-3">{errors.paymentMethod}</p>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Cash on Delivery */}
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === "cod" ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-green-300"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => handlePaymentChange(e.target.value)}
                    className="w-5 h-5 text-green-600 focus:ring-green-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium">Cash on Delivery</span>
                    <p className="text-sm text-gray-600">Pay when you receive your order</p>
                  </div>
                </label>

                {/* UPI */}
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === "upi" ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-green-300"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) => handlePaymentChange(e.target.value)}
                    className="w-5 h-5 text-green-600 focus:ring-green-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium">UPI Payment</span>
                    <p className="text-sm text-gray-600">Pay using UPI apps</p>
                  </div>
                </label>

                {/* Card */}
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === "card" ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-green-300"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => handlePaymentChange(e.target.value)}
                    className="w-5 h-5 text-green-600 focus:ring-green-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium">Debit/Credit Card</span>
                    <p className="text-sm text-gray-600">Pay with card</p>
                  </div>
                </label>

                {/* Net Banking */}
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === "netbanking" ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-green-300"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="netbanking"
                    checked={paymentMethod === "netbanking"}
                    onChange={(e) => handlePaymentChange(e.target.value)}
                    className="w-5 h-5 text-green-600 focus:ring-green-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium">Net Banking</span>
                    <p className="text-sm text-gray-600">Pay using net banking</p>
                  </div>
                </label>
              </div>

              {/* Payment Details based on selection */}
              <div className="mt-6">
                {paymentMethod === "upi" && (
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      UPI ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="upiId"
                      name="upiId"
                      type="text"
                      placeholder="example@upi"
                      value={formData.upiId}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full md:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                        errors.upiId && touched.upiId ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.upiId && touched.upiId && (
                      <p className="text-red-500 text-sm mt-1">{errors.upiId}</p>
                    )}
                    <p className="text-sm text-gray-500 mt-1">e.g., john.doe@oksbi, 9876543210@ybl</p>
                  </div>
                )}

                {paymentMethod === "card" && (
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Card Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full md:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                        errors.cardNumber && touched.cardNumber ? "border-red-500" : "border-gray-300"
                      }`}
                      maxLength="19"
                    />
                    {errors.cardNumber && touched.cardNumber && (
                      <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
                    )}
                  </div>
                )}

                {paymentMethod === "netbanking" && (
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Select Bank <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="bankName"
                      name="bankName"
                      value={formData.bankName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full md:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                        errors.bankName && touched.bankName ? "border-red-500" : "border-gray-300"
                      }`}
                    >
                      <option value="">Select Bank</option>
                      <option value="SBI">State Bank of India (SBI)</option>
                      <option value="HDFC">HDFC Bank</option>
                      <option value="ICICI">ICICI Bank</option>
                      <option value="AXIS">Axis Bank</option>
                      <option value="KOTAK">Kotak Mahindra Bank</option>
                      <option value="PNB">Punjab National Bank</option>
                    </select>
                    {errors.bankName && touched.bankName && (
                      <p className="text-red-500 text-sm mt-1">{errors.bankName}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                type="submit"
                className="w-full p-4 rounded-lg text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all font-semibold text-lg shadow-lg"
              >
                Place Order • Pay ₹{total.toFixed(2)}
              </button>
              <p className="text-center text-gray-600 text-sm mt-3">
                By placing your order, you agree to our Terms & Conditions
              </p>
            </div>
          </form>
        )}
      </div>

      <ToastContainer 
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default OrderPage;