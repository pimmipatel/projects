import React, { useState } from 'react';
import './style.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CardsData from './CardData';

const Home = () => {
  const [CartData, setCartData] = useState(CardsData);
  return (
    <>
      <section className="item_section mt-4 container">
        <h2>Restaurants in Ahmedabad Open Now</h2>
      </section>
    </>
  );
};

export default Home;
