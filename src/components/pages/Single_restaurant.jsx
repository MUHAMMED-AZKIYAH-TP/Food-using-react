import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { axiosinstance } from '../../config/axios'
import star from '/images/star.png'
import clock from '/images/clock.png'
import discount from '/images/discount.png'

const Single_restaurant = () => {
    const [restaurant, setRestaurant] = useState([])
    const { id } = useParams();
    const num = Number(id)
    const token = localStorage.getItem('beartoken')
    const navigate = useNavigate()
    useEffect(() => {
        const getSingleStore = async () => {
            const response = await axiosinstance.get(`single_restaurant/${num}/`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            try {
                setRestaurant(response.data.data.selected_store)
            } catch (error) {
                console.log(error)
            }
        }
        getSingleStore()
    }, [])

    return (
        <div>
            <section className="py-10 lg:px-[25%]">
                <section className="wrapper">
                    <div className="rounded-lg shadow-lg border p-5">
                        <a href="" className="flex justify-start items-start">
                            <img src={restaurant.image} alt="" className="w-[40%] md:w-[30%] rounded-lg mr-6"/>
                                <div className="w-[60%] md:w-[70%]">
                                    <h3 className="text-[#515151] text-[16px] font-semibold mb-2">{ restaurant.name }</h3>
                                    <p className="text-[#515151] text-[12px]">{ restaurant.tagline }</p>
                                    <div className="flex justify-start items-center mt-5 mb-3">
                                        <span className="flex justify-start items-center text-[#515151] text-[14px] font-semibold mr-4">
                                            <img src={star} alt="image" className="w-[16px] mr-2"/>
                                                { restaurant.rating }
                                        </span>
                                        <span className="flex justify-start items-center text-[#515151] text-[14px] font-semibold">
                                            <img src={clock} alt="image" className="w-[16px] mr-2"/>
                                                { restaurant.time } min
                                        </span>
                                    </div>
                                    <span className="flex justify-start items-center text-red-600 text-[10px] md:text-[13px] font-semibold">
                                        <img src={discount} alt="" className="w-[13px] mr-2"/>
                                            **UPTO 50%  DISCOUNT
                                    </span>
                                </div>
                        </a>
                    </div>
                </section>
            </section>
        </div>
    )
}

export default Single_restaurant
