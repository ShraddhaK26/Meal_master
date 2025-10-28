import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Template.css";

// --- Import Images (Corrected Paths) ---
// Use ../ to go up one level from 'Pages' to 'src'
import heroImg from "../assets/images/hero-image.jpg";
import food1 from "../assets/images/food1.jpg";
import food2 from "../assets/images/food2.jpg";
import food3 from "../assets/images/food3.jpg";
import food4 from "../assets/images/food4.jpg";

// A cleaner way to manage your food data
const popularDishes = [
  {
    id: 1,
    img: food1,
    name: "Special Dish 1",
    description: "Fresh ingredients with rich taste and aroma.",
    price: "₹199",
  },
  {
    id: 2,
    img: food2,
    name: "Special Dish 2",
    description: "Fresh ingredients with rich taste and aroma.",
    price: "₹199",
  },
  {
    id: 3,
    img: food3,
    name: "Special Dish 3",
    description: "Fresh ingredients with rich taste and aroma.",
    price: "₹199",
  },
  {
    id: 4,
    img: food4,
    name: "Special Dish 4",
    description: "Fresh ingredients with rich taste and aroma.",
    price: "₹199",
  },
];

const Template = () => {
  return (
    <>
      <Navbar />

      {/* ---------- Hero Section ---------- */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Enjoy <span>Delicious Food</span> in Your Healthy Life
          </h1>
          <p>
            Welcome to our restaurant — where taste meets health. Indulge in
            fresh, delicious meals made with love and served with passion.
          </p>
          <button className="hero-btn">Explore Menu →</button>
        </div>
        <div className="hero-img">
          <img src={heroImg} alt="Delicious food" />
        </div>
      </section>

      {/* ---------- Popular Dishes Section ---------- */}
      <section className="popular">
        <h2>Our Popular Dishes</h2>
        <p>Hand-picked meals that our customers love the most.</p>

        <div className="food-grid">
          {popularDishes.map((dish) => (
            <div key={dish.id} className="food-card">
              <img src={dish.img} alt={dish.name} />
              <h4>{dish.name}</h4>
              <p>{dish.description}</p>
              <span>{dish.price}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Template;