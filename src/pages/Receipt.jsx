import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components";
import { clearCart } from "../redux/action";

const Receipt = () => {
  const cart = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [billingInfo, setBillingInfo] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("");

  useEffect(() => {
    const savedPayment = localStorage.getItem("paymentMethod");

    if (savedPayment === "esewa") {
      navigate("/"); // Skip receipt for eSewa
      return;
    }

    const savedItems = JSON.parse(localStorage.getItem("orderItems"));
    const savedBilling = JSON.parse(localStorage.getItem("billingInfo"));
    if (savedBilling) setBillingInfo(savedBilling);
    if (savedPayment) setPaymentMethod(savedPayment);

    // if (!cart || cart.length === 0) {
    //   navigate("/"); // Redirect if cart is empty
    // }


if (!savedItems || savedItems.length === 0) {
  navigate("/");
}


  }, [cart, navigate]);

  let subtotal = 0;
  let shipping = 30;
  let totalItems = 0;
  cart.forEach((item) => {
    subtotal += item.price * item.qty;
    totalItems += item.qty;
  });

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto my-10 px-4">
        <h1 className="text-3xl font-semibold text-center mb-6">Order Receipt</h1>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Billing Information</h2>
          <div className="space-y-2 mb-6">
            <p>
              <strong>Name:</strong> {billingInfo.firstName} {billingInfo.lastName}
            </p>
            <p>
              <strong>Email:</strong> {billingInfo.email}
            </p>
            <p>
              <strong>Address:</strong> {billingInfo.address}
            </p>
            <p>
              <strong>Payment Method:</strong> {paymentMethod}
            </p>
          </div>

          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 rounded-md">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 border">Product</th>
                  <th className="px-4 py-2 border">Price (Rs.)</th>
                  <th className="px-4 py-2 border">Qty</th>
                  <th className="px-4 py-2 border">Subtotal (Rs.)</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="text-center">
                    <td className="border px-4 py-2">{item.title}</td>
                    <td className="border px-4 py-2">{item.price * 100}</td>
                    <td className="border px-4 py-2">{item.qty}</td>
                    <td className="border px-4 py-2">{item.price * 100 * item.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-2 text-right text-lg font-semibold">
            <p>Products ({totalItems}): Rs.{Math.round(subtotal * 100)}</p>
            <p>Shipping: Rs.{shipping}</p>
            <p>Total: Rs.{Math.round(subtotal * 100 + shipping)}</p>
          </div>

          <div className="text-center mt-6">
            <button
  className="bg-gray-800 text-white py-2 px-6 rounded hover:bg-gray-700"
  onClick={() => {
    dispatch(clearCart());
    localStorage.removeItem("cart");
    navigate("/");
  }}>
  Back to Home
</button>

          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Receipt;
