import React from "react";

export default function SubmitAlbum() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    console.log("Submitted Album:", {
      title: form.get("title"),
      image: form.get("image"),
    });
    alert("Album submitted! (check console for data)");
    e.target.reset();
  };

  return (
    <div className="container mt-5">
      <h2 className="text-warning">Submit Your Album</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Album Title</label>
          <input type="text" className="form-control" name="title" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Album Cover (URL)</label>
          <input type="text" className="form-control" name="image" required />
        </div>
        <button type="submit" className="btn btn-warning">Submit</button>
      </form>
    </div>
  );
}
