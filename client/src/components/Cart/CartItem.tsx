import React from "react";
import { useCartProvider } from "../../hooks/useCartProvider";

// Define the CartItem type
interface CartItem {
  _id: number;
  img: string[];
  name: string;
  price: number;
  quantity: number;
}

// Define the props for the CartItem component
interface CartItemProps {
  cartItem: CartItem;
}

// CartItem component to display a single cart item
const CartItem: React.FC<CartItemProps> = React.memo(({ cartItem }) => {
  const { removeFromCart } = useCartProvider();

  // Destructure cartItem properties for cleaner code
  const { _id, img, name, price, quantity } = cartItem;

  return (
    <tr className="cart-item">
      <td></td>
      <td className="cart-image">
        <img src={img[0]} alt={name} />
        <i
          className="bi bi-x delete-cart"
          onClick={() => removeFromCart(_id)}
          role="button" // Add role for accessibility
          aria-label="Remove item" // Add aria-label for accessibility
        ></i>
      </td>
      <td>{name}</td>
      <td>${price.toFixed(2)}</td>
      <td className="product-quantity">{quantity}</td>
      <td className="product-subtotal">
        ${(price * quantity).toFixed(2)}
      </td>
    </tr>
  );
});

export default CartItem;