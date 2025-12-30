import { useNavigate } from "react-router-dom";

const PaymentFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-semibold text-red-600">
        Payment Failed ❌
      </h1>
      <p>Please try again.</p>

      <button
        onClick={() => navigate("/checkout")}
        className="mt-4 bg-gray-800 text-white px-6 py-2 rounded"
      >
        Back to Checkout
      </button>
    </div>
  );
};

export default PaymentFailed;
