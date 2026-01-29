import './recipe.css'
import { RecipeInfo } from '../../RecipeInfo/RecipeInfo'
import { TfiAlarmClock,TfiBarChart,TfiPieChart } from "react-icons/tfi";
import { RecipeDifficulty } from '../../RecipeDifficulty/RecipeDifficulty';
export const Recipe = ({name,time,servings, calories, image, difficulty})=>{
    return(
        <div className="container">
            <div className="post">
            <img src={image} alt="image" />
            <h3>{name}</h3>
            <div className="values">
                <div className="time"><RecipeInfo icons={<TfiAlarmClock></TfiAlarmClock>}/>{time}</div>
                <div className="servings"> <RecipeInfo icons={<TfiPieChart></TfiPieChart>}/> {servings}</div>
                <div className="calories"><RecipeInfo icons={<TfiBarChart></TfiBarChart>}/> {calories}</div>
            </div>
            <div className="difficulty">
                <RecipeDifficulty difficult={difficulty}></RecipeDifficulty>
            </div>
            </div>
        </div>
    )
}