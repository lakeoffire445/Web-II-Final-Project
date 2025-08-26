import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../redux/favoritesSlice";

export default function Favorites() {
  const favorites = useSelector(state => state.favorites);
  const dispatch = useDispatch();

  return (
    <div className="container mt-5">
      <h2 className="text-warning">Your Favorite Albums</h2>
      {favorites.length === 0 ? <p>No favorites yet.</p> : (
        <div className="row">
          {favorites.map((album, i) => (
            <div key={i} className="col-md-3 card bg-dark text-warning m-2">
              <img src={album.image} className="card-img-top" alt={album.title} />
              <div className="card-body">
                <h5>{album.title}</h5>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => dispatch(removeFavorite(album))}
                >
                  <i className="bi bi-x"></i> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
