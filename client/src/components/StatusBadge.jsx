const STATUS_STYLES = {
  Pending: "bg-amberglow/15 text-amberglow",
  Confirmed: "bg-clinical-100 text-clinical-700",
  Rejected: "bg-pulse/10 text-pulse",
  Completed: "bg-dusk-100 text-dusk-700",
  Cancelled: "bg-dusk-100 text-dusk-400 line-through",
  Paid: "bg-clinical-100 text-clinical-700",
  Unpaid: "bg-amberglow/15 text-amberglow",
  Refunded: "bg-dusk-100 text-dusk-700",
};

const StatusBadge = ({ status }) => (
  <span className={`badge ${STATUS_STYLES[status] || "bg-dusk-100 text-dusk-600"}`}>{status}</span>
);

export default StatusBadge;
