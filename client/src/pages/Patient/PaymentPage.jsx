import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { Loader } from "../../components/Loader";
import { getAppointmentByIdApi, createOrderApi, verifyPaymentApi } from "../../api/endpoints";
import { useAuth } from "../../context/AuthContext";

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    getAppointmentByIdApi(id)
      .then(({ data }) => setAppointment(data.appointment))
      .catch(() => toast.error("Could not load appointment"))
      .finally(() => setLoading(false));
  }, [id]);

  const handlePay = async () => {
    setPaying(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error("Razorpay SDK failed to load. Check your connection.");
        setPaying(false);
        return;
      }

      const { data } = await createOrderApi({ appointmentId: id });

      const options = {
        key: data.keyId,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "MediCare",
        description: `Appointment with Dr. ${appointment.doctorId?.name}`,
        order_id: data.order.id,
        handler: async (response) => {
          try {
            const verifyRes = await verifyPaymentApi({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              appointmentId: id,
            });
            if (verifyRes.data.success) {
              toast.success("Payment successful — appointment confirmed!");
              navigate("/patient/dashboard");
            } else {
              toast.error("Payment verification failed");
            }
          } catch {
            toast.error("Payment verification failed");
          }
        },
        prefill: { name: user?.name, email: user?.email, contact: user?.phone },
        theme: { color: "#0F9D8E" },
        modal: { ondismiss: () => setPaying(false) },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not start payment");
      setPaying(false);
    }
  };

  if (loading) return <Loader label="Loading appointment..." />;
  if (!appointment) return <div className="container-page py-16 text-center text-dusk-500">Appointment not found.</div>;

  return (
    <div className="container-page py-16 max-w-md">
      <div className="card p-8">
        <span className="label">Confirm & pay</span>
        <h1 className="font-display text-2xl font-semibold text-ink">Complete your booking</h1>

        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-dusk-500">Doctor</span><span className="font-medium">Dr. {appointment.doctorId?.name}</span></div>
          <div className="flex justify-between"><span className="text-dusk-500">Specialization</span><span className="font-medium">{appointment.doctorId?.specialization}</span></div>
          <div className="flex justify-between"><span className="text-dusk-500">Date</span><span className="font-medium">{appointment.date}</span></div>
          <div className="flex justify-between"><span className="text-dusk-500">Time</span><span className="font-medium">{appointment.time}</span></div>
          <hr className="border-dusk-100" />
          <div className="flex justify-between text-base"><span className="font-semibold">Total</span><span className="font-display font-semibold text-lg">₹{appointment.fees}</span></div>
        </div>

        <button onClick={handlePay} disabled={paying || appointment.paymentStatus === "Paid"} className="btn-primary w-full mt-6">
          {appointment.paymentStatus === "Paid" ? "Already paid" : paying ? "Opening checkout..." : `Pay ₹${appointment.fees}`}
        </button>
        <p className="text-xs text-dusk-400 mt-3 flex items-center justify-center gap-1">
          <HiOutlineShieldCheck /> Secured by Razorpay (Test Mode)
        </p>
      </div>
    </div>
  );
};

export default PaymentPage;
