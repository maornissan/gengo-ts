/**
 * Example: Submitting translation jobs
 *
 * Run with: npx tsx examples/submit-jobs.ts
 */

import { GengoClient, GengoInsufficientCreditsError } from "../src/index.js";

const client = new GengoClient({
  publicKey: process.env["GENGO_PUBLIC_KEY"] ?? "",
  privateKey: process.env["GENGO_PRIVATE_KEY"] ?? "",
  sandbox: true,
});

async function main() {
  // Get a quote first
  console.log("Getting translation quote...");
  const quote = await client.service.getQuote({
    job_1: {
      body_src: "Hello, world! This is a test translation.",
      lc_src: "en",
      lc_tgt: "ja",
      tier: "standard",
    },
    job_2: {
      body_src: "Welcome to our platform.",
      lc_src: "en",
      lc_tgt: "ja",
      tier: "standard",
    },
  });

  console.log("Quote received:");
  for (const [key, job] of Object.entries(quote.jobs)) {
    if ("credits" in job) {
      console.log(
        `  ${key}: ${job.credits} ${job.currency} (${job.unit_count} units)`
      );
    }
  }

  // Submit the jobs
  console.log("\nSubmitting jobs for translation...");
  try {
    const order = await client.jobs.create({
      job_1: {
        body_src: "Hello, world! This is a test translation.",
        lc_src: "en",
        lc_tgt: "ja",
        tier: "standard",
        slug: "greeting",
        auto_approve: true,
        comment: "Please use a friendly, casual tone.",
      },
      job_2: {
        body_src: "Welcome to our platform.",
        lc_src: "en",
        lc_tgt: "ja",
        tier: "standard",
        slug: "welcome-message",
        auto_approve: true,
      },
    });

    console.log("Order submitted successfully!");
    console.log(`  Order ID: ${order.order_id}`);
    console.log(`  Job count: ${order.job_count}`);
    console.log(`  Credits used: ${order.credits_used} ${order.currency}`);
  } catch (error) {
    if (error instanceof GengoInsufficientCreditsError) {
      console.error("Not enough credits! Please top up your account.");
    } else {
      throw error;
    }
  }
}

main().catch(console.error);
