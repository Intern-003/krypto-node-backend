import { createPaymentSession, waitForSession } from "@paywithglide/glide-js";
import { gtt, usdc } from "@paywithglide/glide-js/currencies";
import { base, polygon } from "@paywithglide/glide-js/chains";
import { config } from "./config.js";

async function startPayment() {
  try {
    // 1️⃣ Create the payment session
    const { sessionId, metadata } = await createPaymentSession(config, {
      paymentCurrency: gtt.on(base),
      settleCurrency: usdc.on(polygon),
      recipientWallet: "0xc3301b3fdbfcb535af691e0fc53b13a859cc0057",
      paymentAmount: "0.1",
      payerAccount: "0x64b6043C48CCe5A8eCB53d25D80Fa117A1Cf344e",
      walletSecret: "het@rjk9mpt0uzc1FNC",
      metadata: { orderId: "123", userId: "456" },
    });

    console.log("Session ID:", sessionId);

    // 2️⃣ Wait for session to complete (async)
    const { sponsoredTransactionHash } = await waitForSession(config, { sessionId });

    console.log("Payment completed, tx hash:", sponsoredTransactionHash);

    return { sessionId, metadata, sponsoredTransactionHash };

  } catch (error) {
    console.error("Payment error:", error);
    throw error;
  }
}

startPayment();
