import React, { useContext, useEffect, useState } from 'react'
import { Shopcontext } from '../context/Shopcontext'
import Title from './Title';
import ProductItem from './ProductItem';

function LatestCollection() {
    const {products} = useContext(Shopcontext);
    const [LatestProducts,setLatestProducts]=useState([]);

    useEffect(()=>{
        setLatestProducts(products.slice(0,10));
    },[])
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
            <Title text1={'LATEST'} text2={'COLLECTION'}></Title>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem I the 
            </p>
        </div>
        {/*REndering Product*/}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
            LatestProducts.map((item,index)=>(
                <ProductItem key={index} id={item._id} image={item.image} name={item.name}price={item.price}></ProductItem>

            ))
        }
        </div>

    </div>
  )
}

export default LatestCollection
