import React from "react";
import "./RecipeSuggestions.css";

function RecipeSuggestions({ foods = [] }) {

    const recipes = [
        {
            name: "Aloo Tomato Curry",
            ingredients: ["potato", "tomato", "onion"]
        },
        {
            name: "Tomato Sandwich",
            ingredients: ["tomato", "bread", "cheese"]
        },
        {
            name: "Aloo Paratha",
            ingredients: ["potato", "flour", "onion"]
        },
        {
            name: "Vegetable Salad",
            ingredients: ["tomato", "onion", "carrot", "cucumber"]
        }
    ];

    const availableFoods = foods.map((food) =>
        food.foodName.toLowerCase().trim()
    );

    const suggestedRecipes = recipes.filter((recipe) =>
        recipe.ingredients.some((ingredient) =>
            availableFoods.includes(ingredient)
        )
    );

    return (
        <div className="recipesect">

            <h2>🍳 Recipe Suggestions</h2>

            {suggestedRecipes.length === 0 ? (
                <p>
                    No recipes available with your current food items.
                </p>
            ) : (

                <div className="recipecontainer">

                    {suggestedRecipes.map((recipe, index) => (

                        <div className="recipecard" key={index}>

                            <h3>{recipe.name}</h3>

                            <p>
                                <strong>Ingredients:</strong>{" "}
                                {recipe.ingredients.join(", ")}
                            </p>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default RecipeSuggestions;