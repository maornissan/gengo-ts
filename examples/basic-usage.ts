/**
 * Basic usage example for gengo-ts
 *
 * Run with: npx tsx examples/basic-usage.ts
 */

import { GengoClient } from "../src/index.js";

const client = new GengoClient({
  publicKey: process.env["GENGO_PUBLIC_KEY"] ?? "",
  privateKey: process.env["GENGO_PRIVATE_KEY"] ?? "",
  sandbox: true, // Use sandbox for testing
});

async function main() {
  // Get account balance
  console.log("Fetching account balance...");
  const balance = await client.account.getBalance();
  console.log(`Balance: ${balance.credits} ${balance.currency}`);

  // Get account info
  console.log("\nFetching account info...");
  const me = await client.account.getMe();
  console.log(`Logged in as: ${me.display_name} (${me.email})`);

  // Get supported languages
  console.log("\nFetching supported languages...");
  const languages = await client.service.getLanguages();
  console.log(`Supported languages: ${languages.length}`);
  console.log(
    "Examples:",
    languages
      .slice(0, 3)
      .map((l) => l.language)
      .join(", ")
  );

  // Get language pairs for English source
  console.log("\nFetching language pairs for English...");
  const pairs = await client.service.getLanguagePairs("en");
  console.log(`Available pairs from English: ${pairs.length}`);
}

main().catch(console.error);
