import styled from "styled-components";
import './RecipeDifficulty.css'

let DifficultyButton = styled.button`
  padding: 10px;
  border-radius: 20px;
  background-color:yellow;
  color:black;
  text-aling:center;
`;

let Easy, Medium, Hard;
let redColor = '#F4320B';
let yellowColor = '#F5B027';
  Easy = styled(DifficultyButton)`
    background-color: ${yellowColor};
  `;
Medium = styled(DifficultyButton)`
  background-color: ${yellowColor};
`;
Hard = styled(DifficultyButton)`
  background-color: ${yellowColor};
`;

export const RecipeDifficulty = ({ difficult }) => {

  switch (difficult) {
    case 0:
      Easy = styled(DifficultyButton)`
        background-color: ${redColor};
      `;
      Medium = styled(DifficultyButton)`
  background-color: ${yellowColor};
`;
Hard = styled(DifficultyButton)`
  background-color: ${yellowColor};
`;
      break;
    case 1:
            Easy = styled(DifficultyButton)`
        background-color: ${yellowColor};
      `;
      Medium = styled(DifficultyButton)`
        background-color: ${redColor};
      `;
      Hard = styled(DifficultyButton)`
  background-color: ${yellowColor}`;
  
      break;
    default:
                  Easy = styled(DifficultyButton)`
        background-color: ${yellowColor};
      `;
            Hard = styled(DifficultyButton)`
        background-color: ${redColor};
      `;
      break;
  }

  return (
    <div className="difficulty">
      <h1>Difficulty</h1>
      <div className="difficulty_levels">
              <Easy>Easy</Easy>
      <Medium>Medium</Medium>
      <Hard>Hard</Hard>
      </div>
    </div>
  );
};
