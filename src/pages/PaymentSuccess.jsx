import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "../redux/action";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(clearCart());
    localStorage.removeItem("cart");

    setTimeout(() => {
      navigate("/receipt");
    }, 1500);
  }, [dispatch, navigate]);

  return (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-semibold text-green-600">
        Payment Successful 🎉
      </h1>
      <p>Redirecting to receipt...</p>
    </div>
  );
};

export default PaymentSuccess;
