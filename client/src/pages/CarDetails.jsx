import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const CarDetails = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const { cars, axios, pickupDate, setPickupDate, returnDate, setReturnDate } = useAppContext()

  const [car, setCar] = useState(null)
  const currency = import.meta.env.VITE_CURRENCY

  //-----------------------------------------
  // ✅ NEW PAYMENT-DRIVEN BOOKING FUNCTION
  //-----------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      // ✅ STEP 1 — CREATE BOOKING
      const bookingRes = await axios.post('/api/bookings/create', {
        car: id,
        pickupDate,
        returnDate
      })

      if (!bookingRes.data.success) {
        toast.error(bookingRes.data.message)
        return
      }

      const booking = bookingRes.data.booking

      if (!booking) {
        toast.error("Booking not created")
        return
      }

      // ✅ STEP 2 — CREATE RAZORPAY ORDER
      const orderRes = await axios.post('/api/payments/create-order', {
        bookingId: booking._id,
        amount: booking.price
      })

      if (!orderRes.data.success) {
        toast.error("Failed to create payment order")
        return
      }

      const { order, key } = orderRes.data

      // ✅ STEP 3 — OPEN RAZORPAY CHECKOUT
      const options = {
        key,
        amount: order.amount,
        currency: "INR",
        name: "Car Rental System",
        description: `Booking for ${car.brand} ${car.model}`,
        order_id: order.id,

        handler: async function (response) {

          try {

            //------------------------
            // ✅ STEP 4 — VERIFY PAYMENT
            //------------------------
            const verifyRes = await axios.post('/api/payments/verify', {
              bookingId: booking._id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })

            if (verifyRes.data.success) {
              toast.success("✅ Payment Successful & Booking Confirmed")
              navigate('/my-bookings')
            }
            else {
              toast.error("❌ Payment verification failed")
            }

          } catch (err) {
            console.error(err)
            toast.error("Payment verification error")
          }

        },

        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999"
        },

        theme: {
          color: "#2563eb"
        }
      }

      const rzp = new window.Razorpay(options)
      rzp.open()

    } catch (error) {
      console.error(error)
      toast.error("❌ Payment flow failed")
    }
  }

  //-----------------------------------------
  // CAR FETCH
  //-----------------------------------------
  useEffect(() => {
    setCar(cars.find(item => item._id === id))
  }, [cars, id])


  //-----------------------------------------
  // JSX
  //-----------------------------------------
  return car ? (

    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>

      <button
        onClick={() => navigate(-1)}
        className='flex items-center gap-2 mb-6 text-gray-500 cursor-pointer'
      >
        <img src={assets.arrow_icon} alt="" className='rotate-180 opacity-65' />
        Back to all cars
      </button>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>

        {/* -------------------------
            LEFT SIDE – CAR DETAILS
        --------------------------*/}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='lg:col-span-2'
        >

          <motion.img
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            src={car.image}
            className='w-full md:max-h-100 rounded-xl shadow-md object-cover'
          />

          <div className='space-y-6 mt-6'>

            <div>
              <h1 className='text-3xl font-bold'>{car.brand} {car.model}</h1>
              <p className='text-gray-500'>{car.category} • {car.year}</p>
            </div>

            <hr />

            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
              {[
                { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
                { icon: assets.fuel_icon, text: car.fuel_type },
                { icon: assets.car_icon, text: car.transmission },
                { icon: assets.location_icon, text: car.location },
              ].map(({ icon, text }) => (
                <div key={text} className='flex flex-col items-center bg-light p-4 rounded-lg'>
                  <img src={icon} className='h-5 mb-2' />
                  {text}
                </div>
              ))}
            </div>

            <div>
              <h1 className='text-xl font-medium mb-3'>Description</h1>
              <p className='text-gray-500'>{car.description}</p>
            </div>

            <div>
              <h1 className='text-xl font-medium mb-3'>Features</h1>
              <ul className='grid sm:grid-cols-2 gap-2'>
                {["360 Camera","Bluetooth","GPS","Heated Seats","Rear View Mirror"].map(item => (
                  <li key={item} className='text-gray-500 flex items-center'>
                    <img src={assets.check_icon} className='h-4 mr-2' />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </motion.div>


        {/* -------------------------
            RIGHT SIDE – BOOKING FORM
        --------------------------*/}
        <motion.form
          onSubmit={handleSubmit}
          className='p-6 sticky top-18 shadow-lg rounded-xl h-max space-y-6'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >

          <p className='flex justify-between text-2xl font-semibold'>
            {currency}{car.pricePerDay}
            <span className='text-sm text-gray-500'>per day</span>
          </p>

          <hr />

          <div>
            <label>Pickup Date</label>
            <input
              required
              type="date"
              value={pickupDate}
              min={new Date().toISOString().split("T")[0]}
              onChange={e => setPickupDate(e.target.value)}
              className='w-full p-2 border rounded-md'
            />
          </div>

          <div>
            <label>Return Date</label>
            <input
              required
              type="date"
              value={returnDate}
              onChange={e => setReturnDate(e.target.value)}
              className='w-full p-2 border rounded-md'
            />
          </div>

          <button className='w-full bg-primary hover:bg-primary-dull text-white py-3 rounded-xl'>
            Book & Pay
          </button>

          <p className='text-center text-sm text-gray-500'>
            Secure Test Payment via Razorpay
          </p>

        </motion.form>

      </div>
    </div>

  ) : (
    <Loader />
  )
}

export default CarDetails
