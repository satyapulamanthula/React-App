import ProductDetails from './ProductDetails';


//let imageurl = require('../images/images/fresh-milk.png');
//let isAvailable = 'Available';

// let badgeClass = 'badge-margin-left-240 badge ';
// badgeClass += isAvailable === 'Available'? 'bg-success' : 'bg-danger';


//const img = require('../Images/OIP.jfif');

function Products(data){
    
return(
    // <div>
    //     <h1>All Products</h1>
    // </div>
    <ul className="list-group shadow">
    <li className="list-group-item"  style={{backgroundColor : data.isAvailable ? 'white' : '#9a9797ff'}}   >
      <div className="media align-items-lg-center flex-column flex-lg-row p-3 d-flex">
            <div className="media-body order-2 order-lg-1">
                <h5 className="mt-0 font-weight-bold mb-2">{data.name}</h5>
                <p className="font-italic text-muted mb-0 small">{data.description}</p>
                <ProductDetails price={data.price} isAvailable={data.isAvailable} />
            </div>
            <img src={data.imageurl} alt="Generic placeholder image" width="200" class="ml-lg-9 order-1 order-lg-2" />
        </div>
    </li>
</ul>
)
}

export default Products;