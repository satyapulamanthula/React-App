import React, {useState} from "react";


function ProductForm(props){
    let [pName, updateName] = useState('');
    let [pPrice, updatePrice] = useState('');
    let [pDescription, updateDescription] = useState('')
    let [pAvalibility, updateAvalibility] = useState('');
    let [pImage, updateImage] = useState('');

    // let [userInput, updateUserInput] = useState(
    //     {
    //        pName : '',
    //        pPrice : '',
    //        pDescription : '',
    //        pAvalible : '',
    //        pImageUrl : '' 
    //     }
    // );
    
    function nameInputHandeler(event){
        updateName(event.target.value);
        // // updateUserInput({
        // //     ...userInput,
        // //     pName : event.target.value
        // // }) //or

        // //Note this is the safest one compared with the above one!
        // updateUserInput((previesState)=>{
        //     return{
        //         ...previesState,
        //         pName : event.target.value
        //     }
        // })

    }

    function priceInputHandeler(event){
        updatePrice(event.target.value);
        // updateUserInput({
        //     ...userInput,
        //     pPrice : event.target.value
        // })
    }

    function descriptionInputHandeler(event){
        updateDescription(event.target.value);
        // updateUserInput({
        //     ...userInput,
        //     pDescription : event.target.value
        // })
    }

    function availabilityInputHandeler(event){
        updateAvalibility(event.target.checked);
        // updateUserInput({
        //     ...userInput,
        //     pAvalible : event.target.value
        // })
    }

    function imageInputHandeler(event){
        updateImage(event.target.value);
        // updateUserInput({
        //     ...userInput,
        //     pImageUrl : event.target.value
        // })
    }

    function createProductEventHandeler(event){
        event.preventDefault();
        let Product = {
            pID: 1, 
        pName: pName, 
        desc: pDescription,
        isAvailable: Boolean(pAvalibility),
        image: pImage,
        price: Number(pPrice)
        }
        updateName('');
        updatePrice('');
        updateDescription('');
        updateAvalibility('');
        updateImage('');

        //console.log(Product);
        props.createProduct(Product);
    }
    return(
        <div>
            <form className="row g-0" onSubmit={createProductEventHandeler}>
                <div className="col-md-6">
                    <label for="name">Product Name</label>
                    <input type="text" 
                            className="form-control" 
                            id="name" 
                            placeholder="Product Name" 
                            value={pName}
                            onChange={nameInputHandeler}/>
                </div>
                <div className="col-md-6">
                    <label for="price">Product Price</label>
                    <input type="number" 
                            min="0.01" step="0.01" 
                            className="form-control" 
                            id="price" 
                            placeholder="Product Price"
                            value={pPrice} 
                            onChange={priceInputHandeler}/>
                </div>

                <div className="form-group">
                    <label for="description">Product Description</label>
                    <input type="text" 
                            className="form-control" 
                            id="description" 
                            placeholder="Product Description" 
                            value={pDescription}
                            onChange={descriptionInputHandeler}/>
                </div>

                <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" role="switch" id="isAvailable" value={pAvalibility} onChange={availabilityInputHandeler}/>
                    <label class="form-check-label" for="isAvailable">Is product available in stock?</label>
                </div>

                <div className="form-group">
                    <label for="select-image">Select product image</label>
                    <input type="file" className="form-control" id="select-image" value={pImage} onChange={imageInputHandeler} />
                </div>
                

                <button type="submit" className="btn btn-primary">Add Product</button>
                <button type="button" onClick={props.onCancle}>Cancle</button>
            </form>
        </div>
    )
}
export default ProductForm;