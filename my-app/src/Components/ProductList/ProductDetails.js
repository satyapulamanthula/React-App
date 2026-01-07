import React, {useState} from "react";
import Button from "./Button";


function ProductDetails(props){
    
    let badgeClass = 'badge-margin-left-240 badge ';
    badgeClass += props.isAvailable? 'bg-success' : 'bg-danger';

    //let productcount = 0;
    let [productcount, updateCount] = useState(0)
    function displayFormattedProductCount(){
        return (
            <div>
                {productcount > 0 ? productcount : <h6>zero</h6>}
            </div>
        )
    }

    let decrementEventHandler = function(){
    //     productcount--;
    //     console.log(productcount);
        updateCount(--productcount);
    }

    let incrementEventHandler = function(){
        // productcount++;
        // console.log(productcount);
        updateCount(++productcount);
    }

    return (
        <div className="d-flex align-items-center justify-content-start mt-1" >
            <h6 className="font-weight-bold my-2" style={{'margin-right':30}}>${props.price}</h6>
            <Button eventHandler = {decrementEventHandler} desiable = {productcount == 0}>-</Button>
            <span style={{padding:'8px 14px', 'fontSize':13}}>
                {displayFormattedProductCount()}
            </span>
            <Button eventHandler = {incrementEventHandler} desiable={productcount}>+</Button>
            <span className={badgeClass}>{props.isAvailable ? 'Available' : 'unAvailable'}</span>
            <span></span>
        </div>
    )
}
export default ProductDetails;