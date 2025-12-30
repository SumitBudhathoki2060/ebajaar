import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]);
  const [loading, setLoading] = useState(false);
  let componentMounted = true;

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const response = await fetch("https://fakestoreapi.com/products/");
      if (componentMounted) {
        const products = await response.clone().json();
        setData(products);
        setFilter(products);
        setLoading(false);
      }

      return () => {
        componentMounted = false;
      };
    };

    getProducts();
  }, []);

  const Loading = () => {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Skeleton key={idx} height={400} />
        ))}
      </div>
    );
  };

  const filterProduct = (cat) => {
    const updatedList = data.filter((item) => item.category === cat);
    setFilter(updatedList);
  };

  const ShowProducts = () => {
    return (
      <>
        <div className="flex flex-wrap justify-center gap-2 py-5">
          <button
            className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200"
            onClick={() => setFilter(data)}
          >
            All
          </button>
          <button
            className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200"
            onClick={() => filterProduct("men's clothing")}
          >
            Men's Clothing
          </button>
          <button
            className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200"
            onClick={() => filterProduct("women's clothing")}
          >
            Women's Clothing
          </button>
          <button
            className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200"
            onClick={() => filterProduct("jewelery")}
          >
            Jewelery
          </button>
          <button
            className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200"
            onClick={() => filterProduct("electronics")}
          >
            Electronics
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filter.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg shadow hover:shadow-lg flex flex-col justify-between"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-64 object-contain p-4"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h5 className="font-semibold text-lg">
                    {product.title.substring(0, 20)}...
                  </h5>
                  <p className="text-gray-600 text-sm mt-1">
                    {product.description.substring(0, 90)}...
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-lg">Rs.{product.price*100}</span>
                  <div className="flex gap-2">
                    <Link
                      to={"/product/" + product.id}
                      className="bg-gray-800 text-white px-3 py-1 rounded hover:bg-gray-700"
                    >
                      Buy Now
                    </Link>
                    <button
                      className="bg-gray-800 text-white px-3 py-1 rounded hover:bg-gray-700"
                      onClick={() => {
                        toast.success("Added to cart");
                        addProduct(product);
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="container mx-auto my-6 px-4">
      <h2 className="text-3xl font-semibold text-center mb-4">Latest Products</h2>
      <hr className="mb-6" />
      {loading ? <Loading /> : <ShowProducts />}
    </div>
  );
};

export default Products;
