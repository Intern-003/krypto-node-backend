import express from "express";
import GlidePaymentSessionController from "./GlidePaymentSessionController.js";
import { validateGlideHeaders } from "./glideMiddleware.js";

const router = express.Router();

// Payment session route
router.post(
  "/create-payment-session",
  validateGlideHeaders,
  GlidePaymentSessionController.createPaymentSession
);

// router.post("/create-payment-session", (req, res) => {
//   console.log("Testing: route hit!", req.body); // log request body too if needed
//   res.json({ message: "Test route hit successfully" }); // send a response
// });


export default router;
