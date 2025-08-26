import React, { useState, useEffect } from 'react';
import { useDispatch } from "react-redux";
import { addFavorite } from "../redux/favoritesSlice";

export default function FeaturedAlbums() {
  const [albums, setAlbums] = useState([]);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    
    setAlbums([
      { title: 'Jai Faak: Bhaihalcha Ni', image: '/images/jai.jpg' },
      { title: 'Binaash: Pagalos Bowlamu', image: '/images/binaash.jpg' },
      { title: 'Disorder: Corrupted Influence', image: '/images/disorder.jpg' },
    ]);
  }, []);

  const filtered = albums.filter(album =>
    album.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="container mt-5">
      <h2 className="text-warning text-center">Featured Albums</h2>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search albums..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="row justify-content-center">
        {filtered.map((album, index) => (
          <div key={index} className="col-md-3 card bg-dark text-warning m-2">
            <img src={album.image} className="card-img-top" alt={album.title} />
            <div className="card-body">
              <h5 className="card-title">{album.title}</h5>
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() => dispatch(addFavorite(album))}
              >
                <i className="bi bi-star"></i> Add to Favorites
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
