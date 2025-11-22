import { useSelector } from "react-redux";

const BagSummery =  ()=> {

    const bagItemsIds = useSelector(state => state.bag);
    const items = useSelector(state => state.items);
    const finalItems = items.filter(item => {
        const itemIndex = bagItemsIds.indexOf(item.id);
        return itemIndex >= 0;
    });

    const CONVENIENCE_FREE = 99;
    let totalItem = bagItemsIds.length;
    let totalMRP = 0;
    let totalDiscount = 0;

    finalItems.forEach((bagItem) => {
        totalMRP += bagItem.original_price;
        totalDiscount += bagItem.original_price - bagItem.current_price;
    });

    let finalPayment = totalMRP - totalDiscount +CONVENIENCE_FREE;


 


  return <div className="order-summary">
                    <h3>Price Details</h3>
                    <div className="summary-line">
                        <span> Total Price</span>
                        <span>₹ {totalMRP}</span> 
                    </div>
                    <div className="summary-line discount-line">
                        <span>Discount on MRP</span>
                        <span>- ₹ {totalDiscount}</span> 
                    </div>
                    <div className="summary-line">
                        <span>Convenience Fee</span>
                        <span>₹ 50</span>
                    </div>
                    <div className="divider"></div>
                    <div className="total-amount">
                        <span>Total Amount</span>
                        <span>₹ {finalPayment}</span> 
                    </div>
                    <button type="button" class="btn btn-info">Place Order</button>
                </div>
}

export default BagSummery;