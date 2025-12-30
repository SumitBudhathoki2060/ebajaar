import React from "react";
import { Footer, Navbar } from "../components";
import { useSelector, useDispatch } from "react-redux";
import { addCart, delCart } from "../redux/action";
import { Link } from "react-router-dom";

const Cart = () => {
  const state = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();

  const EmptyCart = () => (
    <div className="flex flex-col items-center justify-center py-20">
      <h4 className="text-2xl font-semibold mb-6">Your Cart is Empty</h4>
      <Link
        to="/"
        className="border border-gray-700 px-4 py-2 rounded hover:bg-gray-200 flex items-center gap-2"
      >
        <i className="fa fa-arrow-left"></i> Continue Shopping
      </Link>
    </div>
  );

  const addItem = (product) => dispatch(addCart(product));
  const removeItem = (product) => dispatch(delCart(product));

  const ShowCart = () => {
    let subtotal = 0;
    let shipping = 30.0;
    let totalItems = 0;

    state.forEach((item) => {
      subtotal += (item.price*100) * item.qty;
      totalItems += item.qty;
    });

    return (
      <div className="max-w-6xl mx-auto py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Item List */}
          <div className="flex-1">
            <div className="bg-white shadow rounded-lg p-4">
              <h5 className="text-lg font-semibold mb-4">Item List</h5>
              <div className="space-y-4">
                {state.map((item) => (
                  <div key={item.id} className="flex flex-col md:flex-row items-center md:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-24 h-20 object-contain rounded"
                      />
                      <p className="font-medium">{item.title}</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-4">
                      <div className="flex items-center border rounded">
                        <button
                          className="px-3 py-1 hover:bg-gray-200"
                          onClick={() => removeItem(item)}
                        >
                          <i className="far fa-minus">-</i>
                        </button>
                        <p className="px-4">{item.qty}</p>
                        <button
                          className="px-3 py-1 hover:bg-gray-200"
                          onClick={() => addItem(item)}
                        >
                          <i className="far fa-plus">+</i>
                        </button>
                      </div>
                      <p className="font-semibold">
                        Rs.{item.price*100} x {item.qty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white shadow rounded-lg p-4">
              <h5 className="text-lg font-semibold mb-4">Order Summary</h5>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>Products ({totalItems})</span>
                  <span>Rs.{Math.round(subtotal)}</span>
                </li>
                <li className="flex justify-between">
                  <span>Shipping</span>
                  <span>Rs.{shipping}</span>
                </li>
                <li className="flex justify-between font-bold border-t pt-2">
                  <span>Total Amount</span>
                  <span>Rs.{Math.round(subtotal + shipping)}</span>
                </li>
              </ul>
              <Link
                to="/checkout"
                className="block mt-4 w-full bg-gray-800 text-white text-center py-2 rounded hover:bg-gray-700"
              >
                Go to checkout
              </Link>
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
        <h1 className="text-3xl font-semibold text-center mb-4">Cart</h1>
        <hr className="mb-6 border-gray-300" />
        {state.length > 0 ? <ShowCart /> : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Cart;
