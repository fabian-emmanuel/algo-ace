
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

// This function can remain as a fallback or be replaced by a backend call
export async function getStockPrice(symbol: string): Promise<number> {
    console.log(`Fetching price for ${symbol}...`);
    const price = assetPrices[symbol.toUpperCase()];
    if (price) {
        const fluctuation = (Math.random() - 0.5) * (price * 0.01); 
        return parseFloat((price + fluctuation).toFixed(symbol.includes('/') ? 4 : 2));
    }
    const isCurrency = symbol.includes('/');
    const randomPrice = isCurrency ? Math.random() * 2 : Math.random() * 500 + 50;
    return parseFloat(randomPrice.toFixed(isCurrency ? 4 : 2));
}

export async function executeTrade(order: TradeOrder): Promise<{ success: boolean, message: string, pl?: number }> {
    console.log("Attempting to execute real trade via backend service:", order);

    if (!credentials || !credentials.login || !credentials.password || !credentials.server) {
        console.error("Execution failed: Brokerage not connected.");
        return { success: false, message: "Brokerage not connected. Please connect your MT5 account in Settings." };
    }

    // This is where you would call your actual backend service.
    // The backend service would then use a library to connect to the MT5 terminal.
    // The URL 'http://localhost:5000/execute-trade' is a placeholder.
    try {
        const response = await fetch('http://localhost:8000/api/trade', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...order,
                credentials, 
            }),
        });

        const result = await response.json();

        if (!response.ok) {
            console.error("Backend trade execution failed:", result.message);
            return { success: false, message: result.message || "An error occurred with the backend trade executor." };
        }
        
        console.log("Trade executed successfully via backend:", result);
        return result; // The backend should return a { success, message, pl? } object

    } catch (error: any) {
        console.error("Failed to connect to the backend trading service:", error);
        return { 
            success: false, 
            message: "Could not connect to the trading backend. Make sure your local trading server is running." 
        };
    }
}
