import { useDispatch } from "react-redux";
import { bagAction } from "../store/bagSlice";

const BagItem = ({item}) => {

    const dispatch = useDispatch();

    const handleRemove = () => {
        dispatch(bagAction.romoveFromBag(item.id));
    }
  
  return <div className="cart-item-details">
                    <div className="cart-product-box">
                        <img src={item.image} alt="Minimalist Jacket"/>
                        <div className="product-info">
                            <h4>{item.item_name}</h4>
                            <p className="product-description">Sleek design, ultimate comfort for urban explorers. Size: M, Color: Black.</p>
                            <div className="price-and-discount">
                                <span className="current-price-cart">₹ {item.original_price}</span>
                                <span className="original-price-cart">₹ {item.current_price}</span>
                                <span className="discount-percentage-cart">₹ {item.discount_percentage} % off</span>
                            </div>
                            <p className="return-info">Return available until <strong>{item.return_period}</strong></p>
                            <p className="delivery-info">Delivery by <strong>{item.delivery_date}</strong></p>
                            <div className="cart-actions">
                                <button className="btn-remove" onClick={handleRemove}>Remove</button>
                                <button className="btn-move-to-wishlist">Move to Wishlist</button>
                            </div>
                        </div>
                    </div>
                    {/* <!-- Add more cart-product-box for additional items if needed --> */}

                </div>
}

export default BagItem;