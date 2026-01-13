/**
 * HMAC-SHA1 signature generation for Gengo API authentication
 * Uses Web Crypto API for cross-runtime compatibility (Node.js 18+, Deno, Bun)
 */

const encoder = new TextEncoder();

/**
 * Generates HMAC-SHA1 signature of the timestamp using the private key
 */
export async function generateSignature(
  privateKey: string,
  timestamp: string
): Promise<string> {
  const keyData = encoder.encode(privateKey);
  const messageData = encoder.encode(timestamp);

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);

  return arrayBufferToHex(signature);
}

/**
 * Converts an ArrayBuffer to a hexadecimal string
 */
function arrayBufferToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let hex = '';
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i]!.toString(16).padStart(2, '0');
  }
  return hex;
}

/**
 * Gets the current Unix timestamp as a string
 */
export function getTimestamp(): string {
  return Math.floor(Date.now() / 1000).toString();
}

/**
 * Authentication parameters required for every API call
 */
export interface AuthParams {
  api_key: string;
  ts: string;
  api_sig: string;
}

/**
 * Generates the authentication parameters for an API call
 */
export async function generateAuthParams(
  publicKey: string,
  privateKey: string
): Promise<AuthParams> {
  const ts = getTimestamp();
  const api_sig = await generateSignature(privateKey, ts);

  return {
    api_key: publicKey,
    ts,
    api_sig,
  };
}
