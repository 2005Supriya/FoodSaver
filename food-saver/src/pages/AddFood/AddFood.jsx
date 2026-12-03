import "./AddFood.css";
import { useState } from "react";

function AddFood({ foods, setFoods }) {

    const [foodName, setFoodName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [category, setCategory] = useState("");
    const [expiryDate, setExpiryDate] = useState("");

    const [search, setSearch] = useState("");
    const [filterCategory, setFilterCategory] = useState("All");
    const [sortBy, setSortBy] = useState("default");

    const [editingId, setEditingId] = useState(null);

    const filteredFoods = foods
        .filter(
            (food) =>
                food.foodName
                    .toLowerCase()
                    .includes(search.toLowerCase()) &&
                (filterCategory === "All" ||
                    food.category === filterCategory)
        )
        .sort((a, b) => {
            if (sortBy === "expiry") {
                return (
                    new Date(a.expiryDate) -
                    new Date(b.expiryDate)
                );
            }

            return 0;
        });

    function handleSubmit(e) {

        e.preventDefault();

        if (!foodName || !quantity || !category || !expiryDate) {
            alert("Please fill all the fields.");
            return;
        }

        if (editingId !== null) {

            setFoods(
                foods.map((food) =>
                    food.id === editingId
                        ? {
                              ...food,
                              foodName,
                              quantity,
                              category,
                              expiryDate
                          }
                        : food
                )
            );

            setEditingId(null);

        } else {

            const newFood = {
                id: Date.now(),
                foodName,
                quantity,
                category,
                expiryDate
            };

            setFoods([...foods, newFood]);
        }

        setFoodName("");
        setQuantity("");
        setCategory("");
        setExpiryDate("");
    }

    function handleDelete(foodId) {

        setFoods(
            foods.filter((food) => food.id !== foodId)
        );
    }

    function handleEdit(foodId) {

        const selectedFood = foods.find(
            (food) => food.id === foodId
        );

        setFoodName(selectedFood.foodName);
        setQuantity(selectedFood.quantity);
        setCategory(selectedFood.category);
        setExpiryDate(selectedFood.expiryDate);

        setEditingId(foodId);
    }

    function getExpiryStatus(expiryDate) {

        const expiry = new Date(expiryDate);
        const today = new Date();

        expiry.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        const daysLeft =
            (expiry - today) / (24 * 60 * 60 * 1000);

        if (expiry < today) {
            return "🔴 Expired";
        } else if (daysLeft <= 3) {
            return "🟡 Expiring Soon";
        } else {
            return "🟢 Fresh";
        }
    }

    return (
        <>
            <section className="page" id="addfood">

                <form
                    className="addfood"
                    onSubmit={handleSubmit}
                >

                    <h2>Add Food Item</h2>

                    <p>
                        Add your food items to track their expiry
                        dates.
                    </p>

                    <label htmlFor="foodName">
                        Food Name
                    </label>

                    <input
                        id="foodName"
                        type="text"
                        value={foodName}
                        onChange={(e) =>
                            setFoodName(e.target.value)
                        }
                    />

                    <label htmlFor="quantity">
                        Quantity
                    </label>

                    <input
                        id="quantity"
                        type="text"
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(e.target.value)
                        }
                    />

                    <label htmlFor="category">
                        Category
                    </label>

                    <select
                        id="category"
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                    >

                        <option value="">
                            Select Category
                        </option>

                        <option value="Fruits">
                            Fruits
                        </option>

                        <option value="Vegetables">
                            Vegetables
                        </option>

                        <option value="Dairy">
                            Dairy
                        </option>

                        <option value="Bakery">
                            Bakery
                        </option>

                        <option value="Beverages">
                            Beverages
                        </option>

                    </select>

                    <label htmlFor="expiryDate">
                        Expiry Date
                    </label>

                    <input
                        id="expiryDate"
                        type="date"
                        value={expiryDate}
                        onChange={(e) =>
                            setExpiryDate(e.target.value)
                        }
                    />

                    <button type="submit">
                        {editingId !== null
                            ? "Update Food"
                            : "Add Food"}
                    </button>

                </form>

                <div className="searchbox">

                    <input
                        type="text"
                        placeholder="Search food..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                <select
                    value={filterCategory}
                    onChange={(e) =>
                        setFilterCategory(e.target.value)
                    }
                >

                    <option value="All">
                        All
                    </option>

                    <option value="Fruits">
                        Fruits
                    </option>

                    <option value="Vegetables">
                        Vegetables
                    </option>

                    <option value="Dairy">
                        Dairy
                    </option>

                    <option value="Bakery">
                        Bakery
                    </option>

                    <option value="Beverages">
                        Beverages
                    </option>

                </select>

                <select
                    value={sortBy}
                    onChange={(e) =>
                        setSortBy(e.target.value)
                    }
                >

                    <option value="default">
                        Sort By
                    </option>

                    <option value="expiry">
                        Expiry Soonest
                    </option>

                </select>

                <div className="foodlist">

                    <h3>My Food Items</h3>

                    {filteredFoods.length === 0 ? (

                        <div className="emptystate">

                            <h3>
                                No food items found
                            </h3>

                            <p>
                                Add your first food item!
                            </p>

                        </div>

                    ) : (

                        filteredFoods.map((food) => (

                            <div
                                key={food.id}
                                className="foodcard"
                            >

                                <h4>
                                    {food.foodName}
                                </h4>

                                <p>
                                    Quantity: {food.quantity}
                                </p>

                                <p>
                                    Category: {food.category}
                                </p>

                                <p>
                                    Expiry: {food.expiryDate}
                                </p>

                                <p>
                                    Status:{" "}
                                    {getExpiryStatus(
                                        food.expiryDate
                                    )}
                                </p>

                                <button
                                    onClick={() =>
                                        handleEdit(food.id)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        handleDelete(food.id)
                                    }
                                >
                                    Delete
                                </button>

                            </div>

                        ))
                    )}

                </div>

            </section>
        </>
    );
}

export default AddFood;