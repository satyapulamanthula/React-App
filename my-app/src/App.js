// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, {useState, useEffect} from 'react';
import './App.css';
import ProductList from './Components/ProductList/ProductList';
import CreateProduct from './Components/CreateProduct/CreateProduct';
import FilterProduct from './Components/FilterProduct/FilterProduct';

let products = [
    {
        pID: 1, 
        pName: 'Fresh Milk', 
        desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
        isAvailable: true,
        image: 'images/fresh-milk.png',
        price: 12
    },
    {
        pID: 2, 
        pName: 'Cottage Cheese', 
        desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
        isAvailable: false,
        image: "images/cottage-cheese.png",
        price: 10
    },
    {
        pID: 3, 
        pName: 'Brocoli', 
        desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
        isAvailable: true,
        image: "images/brocoli.png",
        price: 15
    },
    {
        pID: 4, 
        pName: 'oranges', 
        desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
        isAvailable: true,
        image: "images/oranges.png",
        price: 20
    },
    {
        pID: 5, 
        pName: 'Olive oil', 
        desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
        isAvailable: false,
        image: "images/olive-oil.png",
        price: 14
    }
]


function App(){
  console.log('Hi Hello');
  // let msg = 'Awesome';
  //let [newProduct, updateProduct] = useState(null)
  // function createProduct(product){
  //   //console.log(product);
  //   updateProduct(product);
  // }


  let [newProductList, updateProductList]= useState(products);
  let [filterTextValue, updateFilterText] = useState('all');

  let filterProductList = newProductList.filter((product)=>{
    if(filterTextValue === 'available'){
      return product.isAvailable === true;
    }
    else if(filterTextValue === 'unavailable'){
      return product.isAvailable=== false;
    }
    else{
      return product;
    }
  });

  function createProduct(product){
    product.pID = newProductList.length+1;
    updateProductList([product, ...newProductList]); 
  }

  function onFilterValusSelected(filterValue){
    updateFilterText(filterValue);
    //console.log(filterValue);
  }
  

  //For useEffect topic
  let [resourceType, updateResourceType] = useState('Home')

  useEffect(()=>{console.log(resourceType);}, [resourceType])
  return(
    <>
      <div className='App'>
        <button onClick={() => {updateResourceType('Home')}}>Home</button>
        <button onClick={() => {updateResourceType('About')}}>About</button>
        <button onClick={() => {updateResourceType('Contact')}}>Contact</button>
        <h3>{resourceType}</h3>

      </div>

        {/* // <div>
  //   <h1 className="myheader">This is for header</h1>
  //   <h1 className="mypara">this is my first {msg} app component {5+10}</h1>
  //   <input type='text'style={{width:'350px',height:'30px'}}></input>
  //   </div> */}
    <div className='row'>
      <div className='col-lg-8 mx-auto'>
        <CreateProduct createproduct={createProduct}></CreateProduct>
        <FilterProduct filterValueSelected={onFilterValusSelected}></FilterProduct>
        {/* <ProductList updateProduct={product}></ProductList> */}
        <ProductList newProductList={filterProductList}></ProductList>
      </div>
    </div>
    </>
  )

  // const p = document.createElement('p');
  // p.textContent ='This is demo text of normal html';
  // return p;
}

// function Greet(props){
// return <h1>Hello, {props.name}</h1>
// }

export default App;