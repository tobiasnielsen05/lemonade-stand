import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../redux/cartSlice";

function Cart() {

  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
  (sum, item) => sum + item.quantity * 5,
  0
);

  return (
    <div className="container">
      <h1>Cart</h1>

      {cartItems.length === 0 && <p>Your cart is empty</p>}

      {cartItems.map((drink) => (
        <div key={drink.idDrink} className="cart-item">
          <h3>{drink.strDrink}</h3>

          <img src={drink.strDrinkThumb} width="100" />

          <p>Quantity: {drink.quantity}</p>

          <button onClick={() => dispatch(increaseQuantity(drink.idDrink))}>
            +
          </button>

          <button onClick={() => dispatch(decreaseQuantity(drink.idDrink))}>
            -
          </button>

          <button onClick={() => dispatch(removeFromCart(drink.idDrink))}>
            Remove
          </button>

        </div>
      ))}
        <h2>Checkout</h2>

<p>Total items: {totalItems}</p>
<p>Total price: ${totalPrice}</p>

<button>Checkout</button>
    </div>
  );
}

export default Cart;