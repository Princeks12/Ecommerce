import React, { useContext } from 'react'
import Title from '../components/Title'
import CartTotal from'../components/CartTotal'
import { assets } from '../assets/assets'
import { useState } from 'react'
import { Shopcontext } from '../context/Shopcontext'
import axios from 'axios'
import { toast } from 'react-toastify'
//import { data } from 'react-router-dom'

function PlaceOrder() {
  const [method,setmethod] = useState('cod');
  const {navigate, backendUrl, token, cartItems,setCartItem,getCartAmount, delivery_fee,products } = useContext(Shopcontext);
  const [formData,setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    zipcode:'',
    country:'',
    phone:''
  })
  const onChangeHandler = (event)=>{
    const name = event.target.name
    const value = event.target.value

    setFormData(data =>({...data,[name]:value}))
  }
  const initPay = (order)=>{
    const options = {
      key:import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount:order.amount,
      currency: order.currency,
      name:'Order Payment',
      description:'Order Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response)=>{
        console.log(response)
        try{
          const {data} = await axios.post(backendUrl + '/api/order/verifyRazorpay',response,{headers:{token}})
          if(data.success){
            navigate('/order')
            setCartItem({})
          }

        }catch(error){
          console.log(error)
        }
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }
  const onSubmitHandler = async (event) =>{
    event.preventDefault()
    try{
      let orderItems = []
      for(const items in cartItems){
        for(const item in cartItems[items]){
          if(cartItems[items][item] > 0){
            const itemInfo = structuredClone(products.find(product =>product._id === items));
            if(itemInfo){
              itemInfo.size = item
              itemInfo.quantity = cartItems[items][item]
              orderItems.push(itemInfo)
            }
          }
        }
      }
      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      }
      switch(method){
        case 'cod':
          const response = await axios.post(backendUrl + '/api/order/place', orderData ,{headers: {token}})
          console.log(response.data);
          if(response.data.success){
             console.log("working")
            setCartItem({})
            console.log("working second")
            navigate('/order');

          }else{
            toast.error(response.data.message)
          }
          break ;
        case 'stripe':
          const responseStripe = await axios.post(backendUrl + '/api/order/stripe',orderData,{headers:{token}}) 
          if(responseStripe.data.success){
            const {session_url} = responseStripe.data
            window.location.replace(session_url)
          }else{
            toast.error(responseStripe.data.message)
          }
          break; 
        
        case 'razorpay':
          const responseRazorpay = await axios.post(backendUrl + '/api/order/razorpay',orderData, {headers:{token}})
          if(responseRazorpay.data.success){
            initPay(responseRazorpay.data.order);
          }

        break;
        default:
        break;  
      }
    }catch(error){
      console.log(error)
      toast.error(error.message)
    }
  }
  return (
    < form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='firstName' value={formData.firstName} className='border border-gray-300 rounded py-1.5  px-3.5 w-full' type='text 'placeholder='First name '/> 
          <input required onChange={onChangeHandler} name='lastName' value={formData.lastName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full'type='text'placeholder='last  name'/>
        </div>
        <input required onChange={onChangeHandler} name='email' value={formData.email} className='border border-gray-300 rounded py-1.5 px-3.5 w-full 'type='email' placeholder='enter email'/>
        <input  required onChange={onChangeHandler} name='street' value={formData.street} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text'placeholder='Street'/>
        <div flex gap-3>
            <input required onChange={onChangeHandler} name='city' value={formData.city}  className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text"placeholder='City' />
            <input required onChange={onChangeHandler} name='state' value={formData.state} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text'placeholder='State'/>
        </div>
        <div flex gap-3>
            <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number"placeholder='Zipcode' />
            <input required onChange={onChangeHandler} name='country' value={formData.country} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text'placeholder='Country'/>
        </div>
        <input onChange={onChangeHandler}name='phone' value={formData.phone} className='border border-gray-300 rounded py-1.5 px-3.5 e-full'type='number' placeholder=' Number'/>
      </div>
      {/* ------------Right Side----------  */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal/>
        </div>
        <div className='mt-12'>
          <Title text1={'PAYMENT'}text2={'METHOD'}/>
          {/*---------Payment Method Selection--------*/}
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={()=>setmethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method ==='stripe'?'bg-green-400':''}`} />
              <img className='h-5 mx-4'src={assets.stripe_logo} alt='strip'/>
            </div>
            <div onClick={()=>setmethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method ==='razorpay'?'bg-green-400':''}`} />
              <img className='h-5 mx-4'src={assets.razorpay_logo} alt='strip'/>
            </div>
            <div onClick={()=>setmethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method ==='cod'?'bg-green-400':''}`} />
              <p className='text-gray-500 text-sm font-medium mx-4' />CASH ON DELIVERY
            </div>
          </div>
          <div className='w-full text-end mt-8'>
            <button type='submit'  className='bg-black text-white px-16 py-3 text-sm'>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </form>
    
  )
}
export default PlaceOrder
