import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import styled from "styled-components";
import recipies from "./data/recepies.json";
import { Recipe } from "./components/Recipes/recipe";
import "./App.css";

function App() {
  console.log(recipies);

  return (
    <div className="Main">
      {recipies.map((item, index) => (
        <Recipe
          key={index}
          name={item.name}
          time={item.time}
          servings={item.servings}
          calories={item.calories}
          image={item.image}
          difficulty={item.difficulty}
        />
      ))}
    </div>
  );
}

export default App;
