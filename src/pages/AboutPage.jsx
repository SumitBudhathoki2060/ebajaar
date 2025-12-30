import React from 'react';
import { Footer, Navbar } from "../components";

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto my-6 px-4">
        <h1 className="text-3xl font-semibold text-center mb-4">About Us</h1>
        <hr className="mb-6 border-gray-300" />
        <p className="text-center text-gray-700 leading-relaxed mb-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
          facere doloremque veritatis odit similique sequi. Odit amet fuga nam
          quam quasi facilis sed doloremque saepe sint perspiciatis explicabo
          totam vero quas provident ipsam, veritatis nostrum velit quos
          recusandae est mollitia esse fugit dolore laudantium. Ex vel explicabo
          earum unde eligendi autem praesentium, doloremque distinctio nesciunt
          porro tempore quis eaque labore voluptatibus ea necessitatibus
          exercitationem tempora molestias. Ad consequuntur veniam sequi ullam
          tempore vel tenetur soluta dolore sunt maxime aliquam corporis est,
          quo saepe dolorem optio minus sint nemo totam dolorum! Reprehenderit
          delectus expedita a alias nam recusandae illo debitis repellat libero,
          quasi explicabo molestiae saepe, dolorem tempore itaque eveniet quam
          dignissimos blanditiis excepturi harum numquam vel nihil? Ipsum
        </p>

        <h2 className="text-2xl font-semibold text-center py-4">Our Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg">
            <img
              className="w-full h-40 object-cover"
              src="https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Mens's Clothing"
            />
            <div className="p-3">
              <h5 className="text-center font-medium">Mens's Clothing</h5>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg">
            <img
              className="w-full h-40 object-cover"
              src="https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Women's Clothing"
            />
            <div className="p-3">
              <h5 className="text-center font-medium">Women's Clothing</h5>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg">
            <img
              className="w-full h-40 object-cover"
              src="https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Jewelery"
            />
            <div className="p-3">
              <h5 className="text-center font-medium">Jewelery</h5>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg">
            <img
              className="w-full h-40 object-cover"
              src="https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Electronics"
            />
            <div className="p-3">
              <h5 className="text-center font-medium">Electronics</h5>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
