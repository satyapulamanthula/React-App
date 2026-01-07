import React, {useState} from 'react';
import Products from './Products';

// let products = [
//     {
//         pID: 1, 
//         pName: 'Fresh Milk', 
//         desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
//         isAvailable: true,
//         image: 'images/fresh-milk.png',
//         price: 12
//     },
//     {
//         pID: 2, 
//         pName: 'Cottage Cheese', 
//         desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
//         isAvailable: false,
//         image: "images/cottage-cheese.png",
//         price: 10
//     },
//     {
//         pID: 3, 
//         pName: 'Brocoli', 
//         desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
//         isAvailable: true,
//         image: "images/brocoli.png",
//         price: 15
//     },
//     {
//         pID: 4, 
//         pName: 'oranges', 
//         desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
//         isAvailable: true,
//         image: "images/oranges.png",
//         price: 20
//     },
//     {
//         pID: 5, 
//         pName: 'Olive oil', 
//         desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
//         isAvailable: false,
//         image: "images/olive-oil.png",
//         price: 14
//     }
// ]


function ProductList(props){
  if(props.newProductList.length ===0)
    return(<h2>No Products are aviable</h2>)
  //console.log(props.updateProduct);
    return(
        
            <ul className='list-group shadow'>
              {
                props.newProductList.map((product) =>{
                  return(
                    <Products
                      key={product.pID}
                      id={product?.pID}
                      name={product?.pName}
                      description = {product?.desc}
                      isAvailable = {product?.isAvailable}
                      imageurl = {product?.image}
                      price = {product?.price}
                    ></Products>)
                })
              }

            </ul>
          
          //  {
              /* <Products
              id={products[0].pID}
              name={products[0].pName}
              description = {products[0].desc}
              isAvailable = {products[0].isAvailable}
              imageurl = {products[0].image}
              price = {products[0].price}
            ></Products>
            <Products
              id={products[1].pID}
              name={products[1].pName}
              description = {products[1].desc}
              isAvailable = {products[1].isAvailable}
              imageurl = {products[1].image}
              price = {products[1].price}
            ></Products>
            <Products
              id={products[2].pID}
              name={products[2].pName}
              description = {products[2].desc}
              isAvailable = {products[2].isAvailable}
              imageurl = {products[2].image}
              price = {products[2].price}
            ></Products>
            <Products
              id={products[3].pID}
              name={products[3].pName}
              description = {products[3].desc}
              isAvailable = {products[3].isAvailable}
              imageurl = {products[3].image}
              price = {products[3].price}
            ></Products>
            <Products
              id={products[4].pID}
              name={products[4].pName}
              description = {products[4].desc}
              isAvailable = {products[4].isAvailable}
              imageurl = {products[4].image}
              price = {products[4].price}
            ></Products>
            <Products></Products> */
          //}
           // {
              /* <Greet name='john' /> */
            //}
    )
}
export default ProductList;