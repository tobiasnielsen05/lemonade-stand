import { useState } from "react";

function LemonadeStand() {
    const [profit, setProfit] = useState(0);

    const sellLemonade = () => {
        setProfit(profit + 5);
    };

    const buyLemons = () => {
        setProfit(profit - 2);
    };

    return (
        <div className="lemonade-container">
            <h2>Profit: ${profit}</h2>
            
            <button onClick={sellLemonade}>
                Sell Lemonade
            </button>

            <button onClick={buyLemons}>
                Buy Lemons
            </button>
        </div>
    );
}

export default LemonadeStand;