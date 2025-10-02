interface IProps {
    name?: string,
}

// Customer
const Customer = ({ name }: IProps) => {

    return (
        <div className='flex-container3'>
            Customer Page <br /> {name}
        </div>

    );
}

export default Customer;