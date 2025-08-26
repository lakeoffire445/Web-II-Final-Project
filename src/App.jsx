import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedAlbums from './components/FeaturedAlbums';
import Favorites from './components/Favorites';
import SubmitAlbum from './components/SubmitAlbum';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<><Hero /><About /><FeaturedAlbums /></>} />
        <Route path="/albums" element={<FeaturedAlbums />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/submit" element={<SubmitAlbum />} />
      </Routes>
    </>
  );
}
