
// IMPORTANT: This is a simulated brokerage service for demonstration purposes.
// In a real-world application, this would interact with a real brokerage API
// and credentials would be stored securely, not in-memory.

export interface BrokerageCredentials {
    platform: 'mt4' | 'mt5';
    login: string;
    password: string;
    server: string;
}

let credentials: BrokerageCredentials | null = null;

export function setBrokerageCredentials(creds: BrokerageCredentials) {
    // In a real app, you would encrypt and store these credentials securely.
    credentials = creds;
    console.log(`${creds.platform.toUpperCase()} credentials set for server:`, creds.server);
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

// Simulate an in-memory portfolio to track P/L
const portfolio: Record<string, { shares: number, costBasis: number }> = {};


export async function getStockPrice(symbol: string): Promise<number> {
    console.log(`Fetching price for ${symbol}...`);
    const price = assetPrices[symbol.toUpperCase()];
    if (price) {
        // Add a small random fluctuation to simulate real-time price changes
        const fluctuation = (Math.random() - 0.5) * (price * 0.01); 
        return parseFloat((price + fluctuation).toFixed(symbol.includes('/') ? 4 : 2));
    }
    // If not found, generate a random price
    const isCurrency = symbol.includes('/');
    const randomPrice = isCurrency ? Math.random() * 2 : Math.random() * 500 + 50;
    return parseFloat(randomPrice.toFixed(isCurrency ? 4 : 2));
}

export async function executeTrade(order: TradeOrder): Promise<{ success: boolean, message: string, pl?: number }> {
    console.log("Executing simulated trade:", order);

    if (!credentials || !credentials.login || !credentials.password || !credentials.server) {
        console.warn("Brokerage not connected, but proceeding with simulation.");
    } else {
        console.log(`Simulating trade on ${credentials.platform.toUpperCase()} account ${credentials.login}`);
    }
    
    const currentPrice = await getStockPrice(order.symbol);

    if (order.action === 'BUY') {
        const cost = order.quantity * currentPrice;
        if (!portfolio[order.symbol]) {
            portfolio[order.symbol] = { shares: 0, costBasis: 0 };
        }
        portfolio[order.symbol].shares += order.quantity;
        portfolio[order.symbol].costBasis += cost;
        
        return { 
            success: true, 
            message: `Successfully bought ${order.quantity} of ${order.symbol} at $${currentPrice.toFixed(2)}` 
        };
    } else if (order.action === 'SELL') {
        const position = portfolio[order.symbol];
        if (!position || position.shares < order.quantity) {
            return { 
                success: false, 
                message: `Cannot sell ${order.quantity} of ${order.symbol}. You only own ${position?.shares || 0}.`
            };
        }

        const avgCostPerShare = position.costBasis / position.shares;
        const costOfSharesSold = avgCostPerShare * order.quantity;
        const proceeds = order.quantity * currentPrice;
        const profitLoss = proceeds - costOfSharesSold;

        position.shares -= order.quantity;
        position.costBasis -= costOfSharesSold;

        return { 
            success: true, 
            message: `Successfully sold ${order.quantity} of ${order.symbol} at $${currentPrice.toFixed(2)}`,
            pl: profitLoss
        };
    }

    return { success: false, message: "Invalid trade action." };
}
