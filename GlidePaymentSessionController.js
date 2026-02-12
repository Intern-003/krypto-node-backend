import { createPaymentSession, waitForSession } from "@paywithglide/glide-js";
import { gtt, usdc } from "@paywithglide/glide-js/currencies";
import { base, polygon } from "@paywithglide/glide-js/chains";
import { config } from "./config.js";

class GlidePaymentSessionController {
  static async createPaymentSession(req, res) {
    //res.json({ success: true, message: "Payment session created from controller" });
    try {
      const { recipientWallet, paymentAmount, metadata } = req.body;
      const payerAccount = "0x64b6043C48CCe5A8eCB53d25D80Fa117A1Cf344e";
      const walletSecret = "het@rjk9mpt0uzc1FNC";

      if (!recipientWallet || !paymentAmount) {
        return res.status(400).json({ error: "recipientWallet and paymentAmount are required" });
      }

      // 1️⃣ Create session
      const session = await createPaymentSession(config, {
        paymentCurrency: gtt.on(base),
        settleCurrency: usdc.on(polygon),
        recipientWallet,
        paymentAmount,
        payerAccount,
        walletSecret,
        metadata,
      });

      const sessionId = session.sessionId;

      // 2️⃣ Wait for session completion
      const { sponsoredTransactionHash } = await waitForSession(config, { sessionId });

      console.log("Payment completed, tx hash:", sponsoredTransactionHash);

      // 3️⃣ Return final response
      return res.status(200).json({
        success: true,
        sessionId,
        metadata: session.metadata,
        sponsoredTransactionHash,
      });

    } catch (error) {
      console.error("Glide Payment Error:", error);
      return res.status(500).json({ error: error.message });
    }
  }
}

export default GlidePaymentSessionController;
