import React from "react";
import "./App.css";
import HoverSwapIcon from "./components/HoverSwapIcon";
import FallIntoPlaceIcon from "./components/FallIntoPlaceIcon";
import HoverSlideCardsIcon from "./components/HoverSlideCardsIcon";
import HoverMorphBadgeIcon from "./components/HoverMorphBadgeIcon";
import HoverSlideNibIcon from "./components/HoverSlideNibIcon";
import MorphPillHoverIcon from "./components/MorphPillHoverIcon";
import MorphPillCards from "./components/MorphPillCards";

function App() {
  return (
    <div className="App" style={{ backgroundColor: "black" }}>
      <HoverSwapIcon durationMs={800} />
      <MorphPillCards durationMs={800} />
      <FallIntoPlaceIcon durationMs={800} />
      <HoverSlideCardsIcon durationMs={800} />
      <HoverMorphBadgeIcon durationMs={800} />
      <HoverSlideNibIcon durationMs={800} />
      <MorphPillHoverIcon durationMs={800} />
      Hello World
    </div>
  );
}

export default App;
