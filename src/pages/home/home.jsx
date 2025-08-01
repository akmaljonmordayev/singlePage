import React, { useState, useEffect } from "react";
import { data } from "../../assets/data";
import { Link, Navigate } from "react-router-dom";
function Home() {
  const handeLogOut = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div>
      <button onClick={handeLogOut}>logout</button>
      {data.map((card, index) => (
        <Link to={`/home/${index + 1}`} key={index}>
          <div className="card">
            <h2>{card.description}</h2>
            <img src={card.img[0]} alt="" />
          </div>
        </Link>
      ))}
    </div>
  );
}

export default Home;
