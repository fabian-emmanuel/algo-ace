
// IMPORTANT: This is a simulated service for demonstration purposes.
// In a real-world application, this would be handled more securely,
// likely by configuring environment variables on the server.

export interface LlmCredentials {
    apiKey: string;
}

let credentials: LlmCredentials | null = null;

export function setLlmApiKey(creds: LlmCredentials) {
    credentials = creds;
    console.log(`LLM API Key has been set for the current session.`);
}

export function getLlmApiKey(): LlmCredentials | null {
    return credentials;
}
