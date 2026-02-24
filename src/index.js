import React from "react";
import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./components/use-popcorn/App.js";
import StarRating from "./common/components/StarRating/StarRating.js";

function MyStarRating() {
  const [rating, setRating] = React.useState(0);
  return (
    <>
      <StarRating maxRating={5} defaultRating={4} onSetRating={setRating} />
      <p>This movie is rated {rating} stars</p>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/*<App />*/}
    <StarRating maxRating={5} />
    <StarRating maxRating={10} color="#ff0000" size={24} />
    <StarRating
      maxRating={7}
      color="#63277a"
      size={36}
      messages={["Terrible", "Bad", "Okay", "Good", "Great"]}
      defaultRating={3}
    />
    <StarRating
      maxRating={5}
      color="#07b"
      size={72}
      messages={["Terrible", "Bad", "Okay", "Good", "Great"]}
      defaultRating={2}
    />
    <MyStarRating />
  </React.StrictMode>,
);
