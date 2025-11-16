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
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  const deliveryfee = 20;
  const taxes = +((subtotal * 0.5) / 100).toFixed(2);
  const total = Math.floor(subtotal + deliveryfee + taxes);

  if (items.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl text-gray-500 font-semibold">
          Your Cart is Empty
        </h2>
      </div>
    );
  }

  const handleConfirmOrder = () => {
    toast.info("Please fill in your delivery details 📝");
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validatePayment = () => {
    if (!paymentMethod) {
      toast.error("⚠️ Please select a payment method!");
      return false;
    }

    if (paymentMethod === "upi" && !formData.upiId) {
      toast.error("⚠️ Please enter your UPI ID!");
      return false;
    }

    if (paymentMethod === "card" && !formData.cardNumber) {
      toast.error("⚠️ Please enter your Card Number!");
      return false;
    }

    if (paymentMethod === "netbanking" && !formData.bankName) {
      toast.error("⚠️ Please select your Bank!");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, address, pincode, contact } = formData;

    if (!name || !email || !address || !pincode || !contact) {
      toast.error("⚠️ Please fill all delivery fields!");
      return;
    }

    if (!validatePayment()) return;

    const newOrder = {
      id: Date.now(),
      status: "pending",
      customer: {
        name,
        email,
        address,
        contact,
      },
      paymentMethod,
      paymentDetails: {
        upiId: formData.upiId,
        cardNumber: formData.cardNumber,
        bankName: formData.bankName,
      },
      items,
      total,
      date: new Date().toLocaleString(),
    };

    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...existingOrders, newOrder]));

    toast.success("✅ Order Placed Successfully!");

    // Clear cart from Redux
    dispatch({ type: "EMPTY_CART" });

    // Redirect to main template page after 1 sec
    setTimeout(() => navigate("/"), 1000);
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
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div className="flex flex-col flex-1">
              <span className="text-lg font-semibold">{item.name}</span>
              <span className="text-green-500">
                Rs {item.price} × {item.qty}
              </span>
            </div>
            <div className="text-lg font-bold text-gray-700">
              Rs {item.price * item.qty}-/
            </div>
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
            <h2 className="text-xl font-bold text-green-600 mb-2">
              Delivery Details
            </h2>

            {["name", "email", "address", "pincode", "contact"].map((field) => (
              <input
                key={field}
                name={field}
                type={field === "email" ? "email" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={formData[field]}
                onChange={handleChange}
                className="p-2 border rounded-md focus:outline-green-400"
              />
            ))}

            <h2 className="text-xl font-bold text-green-600 mt-4">
              Payment Method
            </h2>

            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery (COD)
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                UPI Payment
              </label>

              {paymentMethod === "upi" && (
                <input
                  name="upiId"
                  type="text"
                  placeholder="Enter UPI ID (e.g. abc@upi)"
                  value={formData.upiId}
                  onChange={handleChange}
                  className="p-2 border rounded-md"
                />
              )}

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Debit / Credit Card
              </label>

              {paymentMethod === "card" && (
                <input
                  name="cardNumber"
                  type="text"
                  placeholder="Enter Card Number"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  className="p-2 border rounded-md"
                />
              )}

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="netbanking"
                  checked={paymentMethod === "netbanking"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Net Banking
              </label>

              {paymentMethod === "netbanking" && (
                <select
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  className="p-2 border rounded-md"
                >
                  <option value="">Select Bank</option>
                  <option value="SBI">SBI</option>
                  <option value="HDFC">HDFC</option>
                  <option value="ICICI">ICICI</option>
                  <option value="AXIS">AXIS</option>
                </select>
              )}
            </div>

            <button
              type="submit"
              className="w-full mt-4 p-3 rounded-lg text-white bg-green-500 hover:bg-green-600 transition-all font-semibold"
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

export default OrderPage;
