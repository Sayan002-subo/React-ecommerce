import BagItem from "../components/BagItem";
import BagSummery from "../components/BagSummery";
import { useSelector } from "react-redux";

const Bag = () => {
  const bagItems = useSelector(state => state.bag);
  const items = useSelector(state => state.items);

  const finalItems = items.filter(item => bagItems.includes(item.id));

  return (
    <main>
      <section className="cart-section container">
        <h1 className="cart-title">Your Shopping Bag</h1>

        <div className="cart-content-wrapper">
          {/* Left Side: All Bag Items */}
          <div className="cart-items-column">
            {finalItems.map(item => (
              <BagItem item={item} key={item.id} />
            ))}
          </div>

          {/* Right Side: Order Summary */}
          <div className="order-summary-column">
            <BagSummery />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Bag;
