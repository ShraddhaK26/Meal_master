import React, { useContext, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Nav from '../Components/Nav';
import Categories from '../Category';
import Card from '../Components/Card';
import Card2 from '../Components/Card2';
import { food_items } from '../food';
import { dataContext } from '../context/UserContext';
import { RxCross2 } from 'react-icons/rx';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Home() {
  const { cate, setcate, input, showCard, setshowCard } = useContext(dataContext);
  const items = useSelector((state) => state.Card) || [];
  const navigate = useNavigate();

  // --- Filter food items by search input ---
  useEffect(() => {
    if (input) {
      const newList = food_items.filter((item) =>
        item.food_name.toLowerCase().includes(input.toLowerCase())
      );
      setcate(newList);
    } else {
      setcate(food_items);
    }
  }, [input, setcate]);

  // --- Filter by Category (case-insensitive) ---
  function filter(Category) {
    if (Category.toLowerCase() === 'all') {
      setcate(food_items);
    } else {
      const newList = food_items.filter(
        (item) => item.food_category.toLowerCase() === Category.toLowerCase()
      );
      setcate(newList);
    }
  }

  // --- Cart totals ---
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);
  const deliveryfee = 20;
  const taxes = +(subtotal * 0.5 / 100).toFixed(2);
  const total = Math.floor(subtotal + deliveryfee + taxes);

  return (
    <div className="bg-slate-200 w-full min-h-screen relative">
      <Nav />

      {/* --- Categories --- */}
      {!input && (
        <div className="flex flex-wrap justify-center items-center gap-6 w-full mt-5">
          {Categories.map((item, index) => (
            <div
              key={index}
              className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-lg hover:bg-green-200 cursor-pointer transition-all duration-200"
              onClick={() => filter(item.name)}
            >
              {item.image}
              {item.name}
            </div>
          ))}
        </div>
      )}

      {/* --- Food Cards --- */}
      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8">
        {cate && cate.length > 0 ? (
          cate.map((item, index) => (
            <Card
              key={index}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))
        ) : (
          <div className="text-green-500 text-2xl font-semibold pt-5">No Dish found</div>
        )}
      </div>

      {/* --- Cart Sidebar --- */}
      <div
        className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 flex flex-col items-center overflow-auto z-50 transition-transform duration-500 ${
          showCard ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="w-full flex justify-between items-center">
          <span className="text-green-400 text-[18px] font-semibold">Order items</span>
          <RxCross2
            className="w-[30px] h-[30px] cursor-pointer text-green-400 hover:text-gray-600"
            onClick={() => setshowCard(false)}
          />
        </header>

        {items.length > 0 ? (
          <>
            {/* --- Cart Items --- */}
            <div className="w-full mt-9 flex flex-col gap-8">
              {items.map((item, index) => (
                <Card2
                  key={index}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>

            {/* --- Totals --- */}
            <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8">
              <div className="flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">Subtotal</span>
                <span className="text-green-400 font-semibold text-lg">Rs {subtotal}-/</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">Delivery</span>
                <span className="text-green-400 font-semibold text-lg">Rs {deliveryfee}-/</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">Taxes</span>
                <span className="text-green-400 font-semibold text-lg">Rs {taxes}-/</span>
              </div>
            </div>

            {/* --- Total --- */}
            <div className="w-full flex justify-between items-center p-9">
              <span className="text-2xl text-gray-600 font-semibold">Total</span>
              <span className="text-green-400 font-semibold text-2xl">Rs {total}-/</span>
            </div>

            {/* --- Place Order Button --- */}
            <button
              className="w-[80%] p-3 rounded-lg text-white hover:bg-green-300 transition-all bg-green-500"
              onClick={() => {
                if (items.length === 0) {
                  toast.error('Cart is empty!');
                } else {
                  setshowCard(false);
                  navigate('/order');
                }
              }}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className="text-green-500 text-2xl font-semibold pt-5">Empty Cart</div>
        )}
      </div>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default Home;
