
// IMPORTANT: This is a simulated brokerage service for demonstration purposes.
// In a real-world application, this would interact with a real brokerage API
// and credentials would be stored securely, not in-memory.

interface BrokerageCredentials {
    login: string;
    password: string;
    server: string;
}

let credentials: BrokerageCredentials | null = null;

export function setBrokerageCredentials(creds: BrokerageCredentials) {
    // In a real app, you would encrypt and store these credentials securely.
    credentials = creds;
    console.log("MT5 credentials set for server:", creds.server);
}

export function getBrokerageCredentials(): BrokerageCredentials | null {
    return credentials;
}

interface TradeOrder {
    symbol: string;
    action: 'BUY' | 'SELL';
    quantity: number;
}

// Simulate a map of asset prices
const assetPrices: Record<string, number> = {
    "MSFT": 305.22,
    "AMD": 165.43,
    "TSLA": 180.20,
    "AAPL": 214.50,
    "NVDA": 118.30,
    "GOOGL": 179.10,
    "EUR/USD": 1.07,
    "USD/JPY": 157.25,
    "GBP/USD": 1.27,
};

// Simulate a portfolio to track cost basis
interface PortfolioPosition {
    units: number; // Changed from shares to be more generic
    totalCost: number;
}
const portfolio: Record<string, PortfolioPosition> = {};

export async function getStockPrice(symbol: string): Promise<number> {
    console.log(`Fetching price for ${symbol}...`);
    const price = assetPrices[symbol.toUpperCase()];
    if (price) {
        // Add a small random fluctuation to simulate real-time price changes
        const fluctuation = (Math.random() - 0.5) * (price * 0.01); // Fluctuate by up to 1%
        return parseFloat((price + fluctuation).toFixed(symbol.includes('/') ? 4 : 2));
    }
    // Return a random price if the asset is not in our map
    const isCurrency = symbol.includes('/');
    const randomPrice = isCurrency ? Math.random() * 2 : Math.random() * 500 + 50;
    return parseFloat(randomPrice.toFixed(isCurrency ? 4 : 2));
}

export async function executeTrade(order: TradeOrder): Promise<{ success: boolean, message: string, pl?: number }> {
    console.log("Attempting to execute trade:", order);

    if (!credentials || !credentials.login || !credentials.password || !credentials.server) {
        console.error("Execution failed: Brokerage not connected.");
        return { success: false, message: "Brokerage not connected. Please connect your MT5 account in Settings." };
    }

    // Simulate trade execution
    console.log(`Connecting to MT5 server '${credentials.server}' with login '${credentials.login}'...`);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const price = await getStockPrice(order.symbol);
    const totalValue = price * order.quantity;
    const assetType = order.symbol.includes('/') ? 'units' : 'lots';

    if (order.action === 'BUY') {
        if (!portfolio[order.symbol]) {
            portfolio[order.symbol] = { units: 0, totalCost: 0 };
        }
        portfolio[order.symbol].units += order.quantity;
        portfolio[order.symbol].totalCost += totalValue;
        const message = `Successfully executed BUY order for ${order.quantity} ${assetType} of ${order.symbol} at ${price.toFixed(4)} for a total of $${totalValue.toFixed(2)}.`;
        console.log(message);
        return { success: true, message };
    } else { // SELL
        const position = portfolio[order.symbol];
        if (!position || position.units < order.quantity) {
            const message = `Failed to execute SELL order for ${order.quantity} ${assetType} of ${order.symbol}. Insufficient position.`;
            console.error(message);
            return { success: false, message };
        }

        const avgCostPerUnit = position.totalCost / position.units;
        const costOfSoldUnits = avgCostPerUnit * order.quantity;
        const profitLoss = totalValue - costOfSoldUnits;

        position.units -= order.quantity;
        position.totalCost -= costOfSoldUnits;
        if (position.units === 0) {
            delete portfolio[order.symbol];
        }

        const message = `Successfully executed SELL order for ${order.quantity} ${assetType} of ${order.symbol} at ${price.toFixed(4)}. P/L: $${profitLoss.toFixed(2)}.`;
        console.log(message);

        return {
            success: true,
            message: message,
            pl: parseFloat(profitLoss.toFixed(2)),
        };
    }
}
