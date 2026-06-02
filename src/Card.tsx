import React from 'react'

interface CardProps {
  title: string;
  price: number;
  imageUrl: string;
}

const Card: React.FC<CardProps> = ({ title, price, imageUrl }) => {
  return (
    <div className="card">
      <div className="card-image">
        <img src={imageUrl} alt={title} />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-price">{price} ₽</p>
      </div>
    </div>
  )
}

export default Card
