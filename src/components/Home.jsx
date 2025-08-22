import React, { useEffect, useState } from 'react'
import { axiosinstance } from '../config/axios'
import 'swiper/css'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import { Link } from 'react-router-dom'

const Home = () => {
    const [silders, setSliders] = useState([])
    const [storeCategory, setStoreCategory] = useState([])
    const [stores, setStores] = useState([])

    useEffect(() => {
        const getStore = async () => {
            try {
                const response = await axiosinstance.get('stores/')
                console.log(response)
                setStores(response.data.data)
            } catch (error) {
                console.log(error)
            }
        }
        getStore()
    },[])

    useEffect(() => {
        const getStoreCategory = async () => {
            try {
                const response = await axiosinstance.get('storeCategory/')
                console.log(response)
                setStoreCategory(response.data.data)
            } catch (error) {
                console.log(error)
            }
        }
        getStoreCategory()
    }, [])

    useEffect(() => {
        const getSlider = async () => {
            try {
                const response = await axiosinstance.get('slider/')
                console.log(response)
                setSliders(response.data.data)
            } catch (error) {
                console.log(error)
            }
        }
        getSlider()
    }, [])

    return (
        <div>
            <section className="py-10">
                <section className="wrapper">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={50}
                        breakpoints={{
                            576: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: true,
                        }}
                        loop={true}
                    >
                        {silders.map((item, index) => (
                            <SwiperSlide key={index}>
                                <img
                                    src={item.image}
                                    alt="image"
                                    className="w-full rounded-2xl"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </section>
            </section>

            <section>
                <section className="wrapper">
                    <h1 className="text-[24px] font-semibold mb-5">
                        What is your own mind?
                    </h1>
                    <div className="flex justify-between items-end overflow-scroll">
                        {storeCategory.map((item, index) => (
                            <Link
                                key={index}
                                to={`/user/restaurant/${item.id}`} // or use `to={`/restaurants/${item.id}`}` if you have routes
                                className="min-w-[25%] max-w-[25%] sm:min-w-[20%] sm:max-w-[20%] md:min-w-[15%] md:max-w-[15%]"
                            >
                                <img src={item.image} alt="category" />
                                <h3 className="text-center">{item.name}</h3>
                            </Link>
                        ))}
                    </div>
                </section>
            </section>

            <section>
                <section className="wrapper">
                    <h1 className="text-[24px] font-semibold mb-10 mt-10">Top Restaurants!</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                        {stores.map((store, index) => (
                            <div className="col-span-1 p-4 rounded-lg border mb-10" key={index}>
                                <Link to={`/user/single_restaurant/${store.id}`} className="justify-start flex">
                                    <img className="w-[34%] rounded-xl mr-4" src={store.image} alt="image" />
                                    <div className="w-[65%]">
                                        <h3 className="text-[16px] font-semibold mb-1">{store.name}</h3>
                                        <p className="text-[12px] mb-4">{store.tagline}</p>
                                        <div>
                                            <div className="flex">
                                                <span className="flex justify-start items-center mr-4 gap-2">
                                                    <img src={store.image} alt="image" className="w-[16px]" />
                                                    {store.rating}
                                                </span>
                                                <span className="flex justify-start items-center mr-4 gap-2">
                                                    <img src={store.image} alt="image" className="w-[16px]" />
                                                    {store.time} mins
                                                </span>
                                            </div>
                                            <span className="flex justify-start items-center mr-4 gap-2 mt-3 text-red-600">
                                                <img src={store.image} alt="image" className="w-[16px]" />
                                                <strong>UPTO 50% DISCOUNT</strong>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            </section>


        </div>
    )
}

export default Home
