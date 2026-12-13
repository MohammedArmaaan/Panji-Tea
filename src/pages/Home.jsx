import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';

// Unified Curated Collection & Products Component
import Products from '../components/Products';
import Wholesale from '../components/Wholesale';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div> 
      <Hero />
      <About />
      <Products />
      <Wholesale />
      <Testimonials />
      {/* <Newsletter /> */}
    </div>
  );
};

export default Home;