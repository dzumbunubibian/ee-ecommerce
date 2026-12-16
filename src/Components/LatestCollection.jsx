import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title';

const LatestCollection = () => {

  const { products } = useContext(ShopContext);
const [latestProducts,setLatestProducts] = useState([]);

useEffect(() => {
setLatestProducts(products.slice(0, 10));
},[]);
  return (
    <div className='my-10'>
        <div className='text-center py-8 text -3xl'>
            <Title text1='Latest' text2='Collection'/>
            <p className='text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
        </div>
        <div className= 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 1g:grid-cols-5 gap-4 '>
            {latestProducts.map((product) => (
                <div key={product.id} className='border border-gray-300 p-4'>
                    <img src={product.image} alt={product.name} className='w-full h-auto' />
                    <h3 className='text-lg font-semibold'>{product.name}</h3>
                    <p className='text-gray-500'>{product.description}</p>
                    <p className='text-xl font-bold'>{ShopContext.currency}{product.price.toFixed(2)}</p>
                </div>
            ))}
        </div>

    </div>
  )
}

export default LatestCollection