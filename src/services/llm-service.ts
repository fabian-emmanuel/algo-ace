// IMPORTANT: This is a simulated service for demonstration purposes.
// In a real-world application, this would be handled more securely,
// likely by configuring environment variables on the server.

export interface LlmCredentials {
    apiKey: string;
    model: string;
}

let credentials: LlmCredentials = {
    apiKey: process.env.GEMINI_API_KEY || "",
    model: 'googleai/gemini-2.0-flash',
};

export function setLlmCredentials(creds: LlmCredentials) {
    credentials = creds;
    if (creds.apiKey) {
      process.env.GEMINI_API_KEY = creds.apiKey;
    }
    console.log(`LLM settings have been set for the current session. Model: ${creds.model}`);
}

export function getLlmCredentials(): LlmCredentials {
    return credentials;
}

export function getModel() {
    return credentials.model;
}
