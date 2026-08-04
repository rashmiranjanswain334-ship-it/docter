import Razorpay from "razorpay";

// Lazily instantiated so this module can be safely imported before
// dotenv.config() runs (ES module imports are hoisted above other code).
let instance;

const getRazorpayInstance = () => {
  if (!instance) {
    instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return instance;
};

export default getRazorpayInstance;
