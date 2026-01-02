import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'

const LatestCollection = () => {

    const { Data } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        setLatestProducts(Data);
    }, [Data])

    return (
        <div className='my-10 px-4 sm:px-10'>
            {/* Title Section */}
            <div className='text-center py-8'>
                <h1 id='prata-regular' className='text-4xl sm:text-6xl py-4'>LATEST COLLECTION</h1>
                <p className='text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptas, enim nesciunt aspernatur error, dolorem eaque exercitationem, architecto voluptatem nisi esse numquam modi et deleniti necessitatibus vero porro laborum aliquid ad..</p>
            </div>

            {/* Product Grid */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
                {
                    latestProducts.map((item) => (
                        <div key={item.id} className='group cursor-pointer'>
                            <div className='overflow-hidden border border-gray-200 rounded-lg h-60'>
                                {/* Image hover effect ke sath */}
                                <img 
                                    className='hover:scale-110 transition duration-300 ease-in-out w-full h-auto object-cover' 
                                    src={item.image} 
                                    alt={item.name} 
                                />
                            </div>
                            <div className='pt-3'>
                                <p className='text-sm text-gray-700 font-medium truncate'>{item.name}</p>
                                <p className='text-gray-900 font-bold'>Rs. {item.price}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default LatestCollection;