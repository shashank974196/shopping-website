import React from 'react';
import Hero from '../components/Hero/Hero';
import Popular from '../components/Popular/Popular';
import Offers from '../components/Offers/Offers';
import NewCollections from '../components/NewCollections/NewCollections';
import Newsletter from '../components/Newsletter/Newsletter';

const Home = () => (
  <main>
    <Hero />
    <Popular />
    <Offers />
    <NewCollections />
    <Newsletter />
  </main>
);

export default Home;
