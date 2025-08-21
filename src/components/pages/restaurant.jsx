import React, { useEffect, useState } from 'react'
import { axiosinstance } from '../../config/axios'
import star from '/images/star.png'
import clock from '/images/clock.png'
import discount from '/images/discount.png'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Restaurant = () => {
    const navigation = useNavigate()
    const reload = (id) =>{
        navigation(`/user/restaurant/${id}`)
        window.location.reload()
    }
    const [restaurant, setRestaurant] = useState([])
    const [storeCategory, setStoreCategory] = useState([])
    const {id} = useParams()

    const num = Number(id)
    const token = localStorage.getItem('beartoken')

    useEffect(() => {
        const getRestaurant = async () => {
            const response = await axiosinstance.get(`singleStoreCategory/${num}/`,{
                headers: {Authorization: `Bearer ${token}`}
            })
            try {
                setRestaurant(response.data.data.stores)
                setStoreCategory(response.data.data.categories)
            } catch (error) {
                console.log(error)
            }
        }
        getRestaurant()
    }, [])


    return (
        <div>
            <section className="pt-10">
                <section className="wrapper">
                    <div className="flex justify-between items-end overflow-scroll">
                        {storeCategory.map((category, index) => (
                            <div key={index} className="min-w-[25%] max-w-[25%] sm:min-w-[20%] sm:max-w-[20%] md:min-w-[15%] md:max-w-[15%]">
                                <img src={category.image} alt="image" onClick={()=>{reload(category.id)}} />
                                <h3 className="text-center">{category.name}</h3>
                            </div>
                        ))}
                    </div>
                </section>
            </section>


            <section className="py-10">
                <section className="wrapper">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                        {restaurant.map((store, index) => (
                            <div key={index} className="col-span-1 p-4  rounded-lg  border mb-10">
                                <Link className="justify-start flex" to={`#`}>
                                    <img className="w-[34%] rounded-xl mr-4 " src={store.image} alt="image"/>
                                    <div className="w-[65%]">
                                        <h3 className="text-[16px] font-semibold mb-1">{ store.name }</h3>
                                        <p className="text-[12px] mb-4">{ store.tagline }</p>
                                        <div>
                                            <div className="flex">
                                                <span className="flex justify-start items-center mr-4 gap-2">
                                                    <img src={star} alt="image" className="w-[16px]"/>
                                                        { store.rating }
                                                </span>
                                                <span className="flex justify-start items-center mr-4 gap-2">
                                                    <img src={clock} alt="image" className="w-[16px]"/>
                                                        { store.time } mins
                                                </span>
                                            </div>
                                            <span className="flex justify-start items-center mr-4 gap-2 mt-3">
                                                <img src={discount} alt="image" className="w-[16px]"/>
                                                    **UPTO 50% DISCOUNT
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

export default Restaurant
