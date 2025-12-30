import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import { Link, useParams } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";

import { Footer, Navbar } from "../components";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState([]);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loading2, setLoading2] = useState(false);

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      setLoading2(true);
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      setProduct(data);
      setLoading(false);

      const response2 = await fetch(
        `https://fakestoreapi.com/products/category/${data.category}`
      );
      const data2 = await response2.json();
      setSimilarProducts(data2);
      setLoading2(false);
    };
    getProduct();
  }, [id]);

  const Loading = () => (
    <div className="container my-5 py-2">
      <div className="flex flex-col md:flex-row gap-8">
        <div>
          <Skeleton height={400} width={400} />
        </div>
        <div className="flex-1 space-y-4">
          <Skeleton height={30} width={250} />
          <Skeleton height={90} />
          <Skeleton height={40} width={70} />
          <Skeleton height={50} width={110} />
          <Skeleton height={120} />
          <Skeleton height={40} width={110} inline />
          <Skeleton height={40} width={110} className="mx-3" />
        </div>
      </div>
    </div>
  );

  const ShowProduct = () => (
    <div className="container my-5 py-2">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="md:w-1/2 space-y-4">
          <h4 className="uppercase text-gray-500">{product.category}</h4>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="flex items-center gap-1 text-yellow-500">
            {product.rating && product.rating.rate} <i className="fa fa-star"></i>
          </p>
          <h3 className="text-2xl my-4 font-semibold">${product.price}</h3>
          <p>{product.description}</p>
          <div className="flex gap-3">
            <button
              onClick={() => addProduct(product)}
              className="px-4 py-2 border border-gray-800 rounded hover:bg-gray-800 hover:text-white transition"
            >
              Add to Cart
            </button>
            <Link
              to="/cart"
              className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition"
            >
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  const Loading2 = () => (
    <div className="flex gap-4 my-4 py-4">
      {[...Array(4)].map((_, i) => (
        <Skeleton key={i} height={400} width={250} />
      ))}
    </div>
  );

  const ShowSimilarProduct = () => (
    <div className="flex gap-4 py-4">
      {similarProducts.map((item) => (
        <div key={item.id} className="flex-shrink-0 w-64 bg-white rounded shadow p-3 text-center">
          <img
            src={item.image}
            alt={item.title}
            className="h-72 w-full object-contain mb-2"
          />
          <h5 className="text-sm font-semibold">{item.title.substring(0, 15)}...</h5>
          <div className="flex justify-center gap-2 mt-2">
            <Link
              to={"/product/" + item.id}
              className="px-2 py-1 bg-gray-800 text-white rounded text-sm hover:bg-gray-700 transition"
            >
              Buy Now
            </Link>
            <button
              onClick={() => addProduct(item)}
              className="px-2 py-1 border border-gray-800 rounded text-sm hover:bg-gray-800 hover:text-white transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4">
        {loading ? <Loading /> : <ShowProduct />}
        <div className="my-5">
          <h2 className="text-xl font-semibold mb-2">You may also like</h2>
          <Marquee pauseOnHover={true} pauseOnClick={true} speed={50}>
            {loading2 ? <Loading2 /> : <ShowSimilarProduct />}
          </Marquee>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Product;
