import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function Shop() {

  const [drinks, setDrinks] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=lemon")
      .then(res => res.json())
      .then(data => setDrinks(data.drinks));
  }, []);

  return (
    <div className="shop-grid">
      <h1>Shop</h1>

      {drinks && drinks.map((drink) => (
        <div key={drink.idDrink} className="drink-card">
          <h3>{drink.strDrink}</h3>
          <img src={drink.strDrinkThumb} width="100"/>
          <button onClick={() => dispatch(addToCart(drink))}>
            Add to Cart
          </button>
        </div>
      ))}

    </div>
  );
}

export default Shop;