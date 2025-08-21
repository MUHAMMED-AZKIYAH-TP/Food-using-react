import React, { useEffect, useState } from 'react'
import { axiosinstance } from '../../config/axios'
import { useNavigate } from 'react-router-dom'

const restaurant = () => {
    const [restaurant, setRestaurant] = useState()
    const [storeCategory, setStoreCategory] = useState()
    const navigate = useNavigate()
    useEffect(() => {
        const getRestaurant = async () => {
            const response = await axiosinstance.get('singleStoreCategory/')
            try {
                setRestaurant(response.data.data)
                setStoreCategory(response.data.data)
                console.log(response)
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
                            <LInk to={`singleStoreCategory/${category.id}`} key={index} className="min-w-[25%] max-w-[25%] sm:min-w-[20%] sm:max-w-[20%] md:min-w-[15%] md:max-w-[15%]">
                                <img src={category.image} alt="image" />
                                <h3 className="text-center">{category.name}</h3>
                            </LInk>
                        ))}
                    </div>
                </section>
            </section>


            <section className="py-10">
                <section className="wrapper">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                        {restaurant.map((store, index)(
                            <div className="col-span-1 p-4  rounded-lg  border mb-10">
                                <LInk className="justify-start flex" to={`#`}>
                                    <img className="w-[34%] rounded-xl mr-4 " src="{{store.image.url}}" alt="image"/>
                                    <div className="w-[65%]">
                                        <h3 className="text-[16px] font-semibold mb-1">{ store.name }</h3>
                                        <p className="text-[12px] mb-4">{ store.tagline }</p>
                                        <div>
                                            <div className="flex">
                                                <span className="flex justify-start items-center mr-4 gap-2">
                                                    <img src="{% static 'web/images/star.png' %}" alt="image" className="w-[16px]"/>
                                                        { store.rating }
                                                </span>
                                                <span className="flex justify-start items-center mr-4 gap-2">
                                                    <img src="{% static 'web/images/clock.png' %}" alt="image" className="w-[16px]"/>
                                                        { store.time } mins
                                                </span>
                                            </div>
                                            <span className="flex justify-start items-center mr-4 gap-2 mt-3">
                                                <img src="{% static 'web/images/discount.png' %}" alt="image" className="w-[16px]"/>
                                                    **UPTO 50% DISCOUNT
                                            </span>
                                        </div>
                                    </div>
                                </LInk>
                            </div>
                        ))}
                    </div>
                </section>
            </section>
        </div>
    )
}

export default restaurant
