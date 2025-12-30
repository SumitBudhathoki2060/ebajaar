// For Add Item to Cart
export const addCart = (product) =>{
    return {
        type:"ADDITEM",
        payload:product
    }
}

//For Delete Item to Cart
export const delCart = (product) =>{
    return {
        type:"DELITEM",
        payload:product
    }
}

export const clearCart = () => {
  return {
    type: "CLEAR_CART"
  };
};




// // src/redux/action/index.js

// // ADD ITEM
// export const addCart = (product) => {
//   return {
//     type: "ADDITEM",
//     payload: product,
//   };
// };

// // DELETE ITEM
// export const delCart = (product) => {
//   return {
//     type: "DELITEM",
//     payload: product,
//   };
// };

// // CLEAR ALL ITEMS
// export const clearCart = () => {
//   return {
//     type: "CLEAR_CART",
//   };
// };

