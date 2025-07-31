
// IMPORTANT: This is a simulated brokerage service for demonstration purposes.
// In a real-world application, this would interact with a real brokerage API
// and credentials would be stored securely, not in-memory.

interface BrokerageCredentials {
    apiKey: string;
    secretKey: string;
}

let credentials: BrokerageCredentials | null = null;

export function setBrokerageCredentials(creds: BrokerageCredentials) {
    // In a real app, you would encrypt and store these credentials securely.
    credentials = creds;
    console.log("Brokerage credentials set.");
}

export function getBrokerageCredentials(): BrokerageCredentials | null {
    return credentials;
}

interface TradeOrder {
    ticker: string;
    action: 'BUY' | 'SELL';
    quantity: number;
}

// Simulate a map of stock prices
const stockPrices: Record<string, number> = {
    "MSFT": 305.22,
    "AMD": 165.43,
    "TSLA": 180.20,
    "AAPL": 214.50,
    "NVDA": 118.30,
    "GOOGL": 179.10,
};

// Simulate a portfolio to track cost basis
interface PortfolioPosition {
    shares: number;
    totalCost: number;
}
const portfolio: Record<string, PortfolioPosition> = {};

export async function getStockPrice(ticker: string): Promise<number> {
    console.log(`Fetching price for ${ticker}...`);
    const price = stockPrices[ticker.toUpperCase()];
    if (price) {
        // Add a small random fluctuation to simulate real-time price changes
        const fluctuation = (Math.random() - 0.5) * 2; // between -1 and 1
        return parseFloat((price + fluctuation).toFixed(2));
    }
    // Return a random price if the stock is not in our map
    return parseFloat((Math.random() * 500 + 50).toFixed(2));
}

export async function executeTrade(order: TradeOrder): Promise<{ success: boolean, message: string, pl?: number }> {
    console.log("Attempting to execute trade:", order);

    if (!credentials || !credentials.apiKey || !credentials.secretKey) {
        console.error("Execution failed: Brokerage not connected.");
        return { success: false, message: "Brokerage not connected. Please connect your brokerage account in Settings." };
    }

    // Simulate trade execution
    console.log(`Connecting with API Key: ${credentials.apiKey.substring(0, 4)}...`);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const price = await getStockPrice(order.ticker);
    const totalValue = price * order.quantity;

    if (order.action === 'BUY') {
        if (!portfolio[order.ticker]) {
            portfolio[order.ticker] = { shares: 0, totalCost: 0 };
        }
        portfolio[order.ticker].shares += order.quantity;
        portfolio[order.ticker].totalCost += totalValue;
        const message = `Successfully executed BUY order for ${order.quantity} shares of ${order.ticker} at $${price.toFixed(2)} for a total of $${totalValue.toFixed(2)}.`;
        console.log(message);
        return { success: true, message };
    } else { // SELL
        const position = portfolio[order.ticker];
        if (!position || position.shares < order.quantity) {
            const message = `Failed to execute SELL order for ${order.quantity} shares of ${order.ticker}. Insufficient shares.`;
            console.error(message);
            return { success: false, message };
        }

        const avgCostPerShare = position.totalCost / position.shares;
        const costOfSoldShares = avgCostPerShare * order.quantity;
        const profitLoss = totalValue - costOfSoldShares;

        position.shares -= order.quantity;
        position.totalCost -= costOfSoldShares;
        if (position.shares === 0) {
            delete portfolio[order.ticker];
        }

        const message = `Successfully executed SELL order for ${order.quantity} shares of ${order.ticker} at $${price.toFixed(2)}. P/L: $${profitLoss.toFixed(2)}.`;
        console.log(message);

        return {
            success: true,
            message: message,
            pl: parseFloat(profitLoss.toFixed(2)),
        };
    }
}