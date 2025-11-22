import { useDispatch, useSelector } from "react-redux";
import { bagAction } from "../store/bagSlice";
import { IoAddCircleSharp } from "react-icons/io5";
import { FaDeleteLeft } from "react-icons/fa6";

const HomeItem = ({ item }) => {
  const dispatch = useDispatch();

  const bagItems = useSelector((store) => store.bag);
  const elemeantFound = bagItems.indexOf(item.id) >= 0;
  //console.log(item.id , elemeantFound);

  const handleAddToBag = () => {
    dispatch(bagAction.addToBag(item.id));
  };

  const handleRemove = () => {
    dispatch(bagAction.romoveFromBag(item.id));
  };

  return (
    <div className="product-card">
      <img src={item.image} alt={item.item_name} />
      <div className="card-content">
        <h3>{item.item_name}</h3>
        <div className="product-rating">
          <span className="stars">{item.rating?.stars ?? 0}★</span>
          <span className="rating-count">({item.rating?.count ?? 0})</span>
        </div>
        <p className="description">
          Sleek design, ultimate comfort for urban explorers. Perfect for a
          sharp look.
        </p>
        <div className="price-info">
          <span className="original-price">₹ {item.original_price}</span>
          <span className="current-price">₹ {item.current_price}</span>
          <span className="discount-percentage">
            {item.discount_percentage}% OFF
          </span>
        </div>

        {elemeantFound ? (
          <button type="button" className="btn btn-danger" onClick={handleRemove}>
            <FaDeleteLeft /> REMOVE
          </button>
        ) : (
          <button
            type="button"
            style={{ margin: "10px" }}
            className="btn btn-success"
            onClick={handleAddToBag}
          >
            <IoAddCircleSharp /> ADD TO BAG
          </button>
        )}
      </div>
    </div>
  );
};

export default HomeItem;
