import React from 'react';
import './App.css'; 
import {AiFillStar} from 'react-icons/ai'
const Card = ({ id,title, posterURL }) => {
  return (
    <div className="movie-card" key={id}>
      <div className="card-image-container">
        <img 
          src={posterURL ? posterURL : img} 
          alt={title}
          className="card-image"
     
        />
      </div>
      <div className="card-content">
        <AiFillStar color='yellow'/>
        <h3 className="card-title">{title}</h3>
      </div>
    </div>
  );
};

export default Card;