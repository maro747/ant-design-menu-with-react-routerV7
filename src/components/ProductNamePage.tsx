interface IProps {
    name?: string,
}

// ProductName
const ProductName = ({ name }: IProps) => {

    return (
        <div className='flex-container3'>
            Product Name Page <br /> {name}
        </div>

    );
}

export default ProductName;