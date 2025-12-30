import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Navbar, Footer } from "../components";
import { delCart } from "../redux/action";

const Checkout = () => {
  const cart = useSelector((state) => state.handleCart);
  
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const navigate = useNavigate();

  // Billing info state
  const [billingInfo, setBillingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
  });

  const handleBillingChange = (e) => {
    setBillingInfo({
      ...billingInfo,
      [e.target.name]: e.target.value,
    });
  };

  // Check login status
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn || isLoggedIn !== "true") {
      navigate("/Login");
    }
  }, [navigate]);

  const EmptyCart = () => (
    <div className="flex flex-col items-center justify-center py-20">
      <h2 className="text-2xl font-semibold mb-6">Your cart is empty</h2>
      <Link
        to="/"
        className="border border-gray-700 px-4 py-2 rounded hover:bg-gray-200 flex items-center gap-2"
      >
        <i className="fa fa-arrow-left"></i> Continue Shopping
      </Link>
    </div>
  );

  const ShowCheckout = () => {
    let subtotal = 0;
    let shipping = 30;
    let totalItems = 0;

    cart.forEach((item) => {
      subtotal += item.price * item.qty;
      totalItems += item.qty;
    });

   const handleSubmit = (e) => {
  e.preventDefault();

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (!isLoggedIn || isLoggedIn !== "true") {
    alert("Please login before checkout");
    navigate("/login");
    return;
  }

  // Save order info
  localStorage.setItem("orderItems", JSON.stringify(cart));
  localStorage.setItem("billingInfo", JSON.stringify(billingInfo));
  localStorage.setItem("paymentMethod", paymentMethod);

  if (paymentMethod === "esewa") {
    navigate("/esewa-pay");
  } else {
    navigate("/Receipt");
  }
};



    return (
      <div className="max-w-6xl mx-auto py-6 px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white shadow rounded-lg p-4">
              <h5 className="text-lg font-semibold mb-4">Order Summary</h5>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  Products ({totalItems}) <span>Rs.{Math.round(subtotal * 100)}</span>
                </li>
                <li className="flex justify-between">
                  Shipping <span>Rs.{shipping}</span>
                </li>
                <li className="flex justify-between font-bold border-t pt-2">
                  Total <span>Rs.{Math.round(subtotal * 100 + shipping)}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Billing Form */}
          <div className="flex-1">
            <div className="bg-white shadow rounded-lg p-4">
              <h4 className="text-lg font-semibold mb-4">Billing Address</h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label>First Name:</label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={billingInfo.firstName}
                      onChange={handleBillingChange}
                      required
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label>Last Name:</label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={billingInfo.lastName}
                      onChange={handleBillingChange}
                      required
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label>Email:</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={billingInfo.email}
                      onChange={handleBillingChange}
                      required
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label>Address:</label>
                    <input
                      type="text"
                      name="address"
                      placeholder="Address"
                      value={billingInfo.address}
                      onChange={handleBillingChange}
                      required
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                </div>

                <hr className="my-4" />
                <h4 className="text-lg font-semibold mb-4">Payment Method</h4>

                <div className="flex flex-col md:flex-row gap-4 mb-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="form-radio text-gray-800 focus:ring-2 focus:ring-gray-400"
                    />
                    Card
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={() => setPaymentMethod("COD")}
                      className="form-radio text-gray-800 focus:ring-2 focus:ring-gray-400"
                    />
                    Cash on Delivery
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="esewa"
                      checked={paymentMethod === "esewa"}
                      onChange={() => setPaymentMethod("esewa")}
                      className="form-radio text-gray-800 focus:ring-2 focus:ring-gray-400"
                    />
                    eSewa
                  </label>
                </div>

                {paymentMethod === "card" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label>Name on Card:</label>
                      <input
                        type="text"
                        placeholder="Name on card"
                        className="w-full border px-3 py-2 rounded"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label>Card Number:</label>
                      <input
                        type="text"
                        placeholder="Card number"
                        className="w-full border px-3 py-2 rounded"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label>Expiration:</label>
                      <input
                        type="text"
                        placeholder="Expiration"
                        className="w-full border px-3 py-2 rounded"
                        required
                      />
                    </div>
                  </div>
                )}

                <hr className="my-4" />
                <button
                  type="submit"
                  className="w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-700"
                >
                  Continue
                </button>
                
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto my-6 px-4">
        <h1 className="text-3xl font-semibold text-center mb-4">Checkout</h1>
        <hr className="mb-6 border-gray-300" />
        {cart.length ? ShowCheckout() : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
