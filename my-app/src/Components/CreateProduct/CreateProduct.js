import React, {useState} from "react";
import { Button } from "bootstrap";
import ProductForm from "./ProductForm";

function CreateProduct(props){
    let [showForm, updateShowForm]=useState(false)
    function onCreateproduct(product){
        //console.log(product)
        props.createproduct(product);
    }
    function onCreateNewProduct(){
        updateShowForm(true);
    }

    function onProductSubmittedOrCancled(){
        updateShowForm(false);
    }

    return(
            <div style={{backgroundColor:'white', padding:'10px, 30px', borderRadius:2}}>
                {!showForm && <button onClick={onCreateNewProduct}>Create Product</button>}
                {showForm && <ProductForm createProduct={onCreateproduct } onCancle={onProductSubmittedOrCancled} ></ProductForm>}                
            </div>
    )
}
export default CreateProduct;