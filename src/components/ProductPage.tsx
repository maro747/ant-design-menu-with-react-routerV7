
import { useParams } from 'react-router';
import { getProduct } from '../services/products';

// Product
const Product = () => {
    const params = useParams();
    console.log('params id');
    console.log(params.id);
    // get the product name
    const productName = getProduct(params.id);
    return (
        <div className='flex-container3'>
            Product Page <br /> {productName}
        </div>


    );
}

export default Product;