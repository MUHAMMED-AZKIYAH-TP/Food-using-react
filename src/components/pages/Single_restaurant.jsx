import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosinstance } from '../../config/axios';
import star from '/images/star.png';
import clock from '/images/clock.png';
import discount from '/images/discount.png';
import cartIcon from '/images/cart.png';
import vegIcon from '/images/non.png';

const Single_restaurant = () => {
    const [restaurant, setRestaurant] = useState({});
    const [category, setCategory] = useState([]);
    const [productsWithQuantities, setProductsWithQuantities] = useState([]);
    const [carts, setCarts] = useState([]);
    const [itemCount, setItemCount] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);

    const { id } = useParams();
    const token = localStorage.getItem('beartoken');
    const navigate = useNavigate();

    const handleAddToCart = async (Id) => {
        try {
            const response = await axiosinstance.post(
                `add_to_cart/${Id}/`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            alert('Item added to cart');
        } catch (error) {
            alert('Failed to add item to cart');
            console.error(error);
        }
    };



    useEffect(() => {
        const getSingleStore = async () => {
            const response = await axiosinstance.get(`single_restaurant/${id}/`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            const data = response.data.data;
            setRestaurant(data.selected_store);
            setCategory(data.category);
            setProductsWithQuantities(data.products_with_quantities);
            setCarts(data.carts);
            setItemCount(data.item);
            setTotalAmount(data.amount);
        };

        getSingleStore();
    }, [id, token]);

    return (
        <div>
            {/* Store Info */}
            <section className="py-10 lg:px-[25%]">
                <div className="rounded-lg shadow-lg border p-5">
                    <div className="flex justify-start items-start">
                        <img src={restaurant.image} alt="" className="w-[40%] md:w-[30%] rounded-lg mr-6" />
                        <div className="w-[60%] md:w-[70%]">
                            <h3 className="text-[#515151] text-[16px] font-semibold mb-2">{restaurant.name}</h3>
                            <p className="text-[#515151] text-[12px]">{restaurant.tagline}</p>
                            <div className="flex justify-start items-center mt-5 mb-3">
                                <span className="flex items-center text-[#515151] text-[14px] font-semibold mr-4">
                                    <img src={star} alt="star" className="w-[16px] mr-2" />
                                    {restaurant.rating}
                                </span>
                                <span className="flex items-center text-[#515151] text-[14px] font-semibold">
                                    <img src={clock} alt="clock" className="w-[16px] mr-2" />
                                    {restaurant.time} min
                                </span>
                            </div>
                            <span className="flex items-center text-red-600 text-[10px] md:text-[13px] font-semibold">
                                <img src={discount} alt="discount" className="w-[13px] mr-2" />
                                UPTO 50% DISCOUNT
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Food Categories and Items */}
            <section className="py-10 lg:px-[25%] mb-14 lg:mb-0">
                {category.map((cat) => {
                    const categoryItems = productsWithQuantities.filter(
                        (item) => item.product.category === cat.id
                    );

                    if (categoryItems.length === 0) return null;

                    return (
                        <div key={cat.id} className="border-b-4 mb-12">
                            <h2 className="text-[#515151] text-[20px] font-bold p-5">{cat.name}</h2>
                            {categoryItems.map((item) => (
                                <div key={item.product.id} className="border-b p-5">
                                    <div className="flex justify-between items-start">
                                        <div className="w-[60%] md:w-[75%]">
                                            <img src={vegIcon} alt="" className="w-[14px]" />
                                            <h3 className="text-[#515151] text-[16px] font-bold mb-1">
                                                {item.product.name}
                                            </h3>
                                            <p className="text-[#515151] text-[16px] font-semibold mb-5">
                                                ₹ {item.product.price}
                                            </p>

                                            {item.quantity > 0 ? (
                                                <div className="rounded-lg md:mr-24">
                                                    <button className="py-2 px-3 bg-[#2AC489] rounded-s-lg text-white font-semibold">
                                                        -
                                                    </button>
                                                    <span className="ml-3 mr-3">{item.quantity}</span>
                                                    <button className="py-2 px-3 bg-[#2AC489] rounded-e-lg text-white font-semibold">
                                                        +
                                                    </button>
                                                </div>
                                            ) : (
                                                <button onClick={() => handleAddToCart(item.product.id)} className="text-[12px] text-white font-semibold rounded-md border-2 py-[2px] px-3 bg-[#2AC489]">
                                                    ADD
                                                </button>
                                            )}
                                        </div>
                                        <div className="w-[40%] md:w-[20%]">
                                            <img
                                                src={item.product.image}
                                                alt=""
                                                className="w-full shadow-lg rounded-lg mr-6"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                })}

                {/* Cart Summary */}
                {carts.length > 0 && (
                    <div className="bg-red-500 px-4 rounded-xl h-[50px] flex justify-between items-center">
                        <p className="text-[16px] text-white font-semibold">
                            {itemCount} item | ₹ {totalAmount}
                        </p>
                        <div className="flex justify-start items-center cursor-pointer" onClick={() => navigate('/cart')}>
                            <p className="text-[16px] text-white font-semibold mr-3">View Cart</p>
                            <img src={cartIcon} alt="cart" className="w-[18px]" />
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Single_restaurant;
