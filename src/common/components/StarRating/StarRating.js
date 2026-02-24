import { useEffect, useState } from "react";
import { Star } from "./Star";

const containerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

const starContainerStyle = {
  display: "flex",
};

export default function StarRating({
  maxRating = 5,
  color = "#fcc419",
  size = 48,
  className = "",
  messages = [],
  defaultRating = 0,
  onSetRating,
}) {
  const [rating, setRating] = useState(defaultRating);
  const [tempRating, setTempRating] = useState(0);

  useEffect(() => {
    if (onSetRating) onSetRating(defaultRating);
  }, [defaultRating, onSetRating]);

  function handleRating(rating) {
    setRating(rating);
    if (onSetRating) onSetRating(rating);
  }

  const textStyle = {
    lineHeight: "1",
    margin: "0",
    color,
    fontSize: `${size / 1.5}px`,
  };

  return (
    <div style={containerStyle} className={className}>
      <div style={starContainerStyle}>
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            key={i}
            full={tempRating ? i < tempRating : i < rating}
            onRating={() => handleRating(i + 1)}
            onHover={() => setTempRating(i + 1)}
            onLeave={() => setTempRating(0)}
            color={color}
            size={size}
          />
        ))}
      </div>
      <p style={textStyle}>
        {messages.length === maxRating
          ? messages[tempRating - 1] || messages[rating - 1]
          : `${tempRating || rating} of ${maxRating} stars`}
      </p>
    </div>
  );
}
