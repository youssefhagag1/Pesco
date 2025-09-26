import React, { useEffect, useRef, useState } from 'react';
import "./ProductDetails.css"
import Swal from 'sweetalert2'
import ProductDetailsStyles from "./ProductDetails.module.css"
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct } from "../../rtk/Slices/product-slice"
import { addReviwe, fetchReviwe } from "../../rtk/Slices/reviwe-slice"
import Background from "../Background/Background"
import { Container, Row, Col, Image } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import Rating from "../Rating/Rating"
import 'swiper/css/pagination';
import 'swiper/css';
import { Pagination } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faBoxOpen, faCarBurst, faTags } from '@fortawesome/free-solid-svg-icons';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import Title from "../Title/Title";
import Subtitle from '../Subtitle/Subtitle';
import Product from "../Product/Product" // Make sure to import the new component
import { fetchProducts } from '../../rtk/Slices/products-slice';
import { addToCart, fetchCart } from '../../rtk/Slices/cart-slice';
import { faFaceAngry, faFaceFrown, faFaceMeh, faFaceSmile, faFaceGrinStars } from "@fortawesome/free-regular-svg-icons";
import { addProduct } from '../../rtk/Slices/whishlist-slice';
function ProductDetails() {
    const navigate = useNavigate();
    const location = useLocation();
    const imageRef = useRef();
    const swiperRef = useRef();
    const { id } = useParams();
    const dispatch = useDispatch();
    const { cart } = useSelector(state => state.cart)
    const product = useSelector(state => state.product);
    const products = useSelector(state => state.products);
    const {reviwes : productReviwe} = useSelector(state => state.productReviwe);
    const [relatedProducts, setRelatedProducts] = useState([]);
    let [amount, setAmount] = useState(1); // Keep this state for the main product
    const user = JSON.parse(localStorage.getItem("user"));
    const [emojiRating, setEmojiRating] = useState(0);
    const emojis = [
    { id: 1, icon: faFaceAngry },      // 😠
    { id: 2, icon: faFaceFrown },      // ☹️
    { id: 3, icon: faFaceMeh },        // 😐
    { id: 4, icon: faFaceSmile },      // 🙂
    { id: 5, icon: faFaceGrinStars },  // 🤩
    ];
    useEffect(() => {
        dispatch(fetchProduct(id))
        dispatch(fetchReviwe(id))
        dispatch(fetchProducts())
        user && dispatch(fetchCart(user.id))
    }, [id])

    useEffect(() => {
        if (!product?.related_products?.length || !products?.length) return;
        const related = products.filter(p => product.related_products.includes(Number(p.id)));
        setRelatedProducts(related);
    }, [product, products]);



    useEffect(() => {
        if (cart && product) {
            let currentIndex = cart.products.findIndex(p => {
                return p.id == product.id
            })
            if (currentIndex >= 0) {
                setAmount(cart.products[currentIndex].amount)
            } else {
                setAmount(1); // Reset amount if not in cart
            }
        }
    }, [cart, product, id])

    const changeImage = (image) => {
        if (image != imageRef.current.src) {
            imageRef.current.src = image;
            imageRef.current.classList.add(ProductDetailsStyles.flash);

            setTimeout(() => {
                imageRef.current.classList.remove(ProductDetailsStyles.flash);
            }, 400);
        }
    }

    const handleInfo = (infos) => {
        const singleInfo = [];
        for (let i in infos) {
            singleInfo.push(<div className='d-flex mb-2 justify-content-between' key={i}>
                <span >{i}</span>
                <span >{infos[i]}</span>
            </div>)
        }
        return singleInfo
    }

    const getCreationTime = (createdAt) => {
        const date = new Date(createdAt);
        return date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    const handleAddToCart = () => {
        if (!user) {
            navigate("/login" , {state : {from : location.pathname}})
        }

        dispatch(addToCart({
            userId: user.id,
            product: {
                id: product.id,
                name: product.title,
                image: product.images[0],
                price: product.price,
                amount,
                category : product.category.slug
            }
        }));
    };
   const handleAddReviwe = (e) => {
    e.preventDefault();
    if(!user){
        navigate("/login" , {state : {from : location.pathname}})
    }
    else if(emojiRating === 0){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Must be select emoji",
        });
    }
    else{
        const reviwe = {
            review: { 
                userId: user.id,
                rating: emojiRating,
                comment: e.target.comment.value,
                createdAt: new Date().toISOString(), 
                username: user.username,
                reviewId: Date.now(), 
                email: e.target.email.value,
                name: e.target.name.value,
                image: user.avatar
            }
        }
        dispatch(addReviwe({id, reviwe}))
    }
}
    const handleAddToWishlist = (product) =>{
        if(user){
            dispatch(addProduct({
            userId : user.id,
            product : {
            id : product.id,
            name : product.title,
            image : product.images[0],
            price : product.price,
            amount : 1,
            category : product.category.slug
            }
            }))
        }else{
            navigate("/login", { state: { from: location.pathname } });

        }
    }
    if (!product.images || !productReviwe?.reviews) return null;

    return (
        <div className={ProductDetailsStyles.product}>
            <Background name={"product"} path={[product.title]} />
            <Container>
                <Row className='gx-xl-5 gy-5'>
                    <Col xl={6} >
                        <div className={`mb-4 ${ProductDetailsStyles.img}`}>
                            <Image src={product.images[0]} ref={imageRef} fluid />
                        </div>
                        <>
                            <Swiper
                                spaceBetween={20}
                                breakpoints={{
                                    0: {
                                        slidesPerView: 2,
                                    },
                                    768: {
                                        slidesPerView: 3,
                                    },
                                }}
                            >
                                {
                                    product.images.map((image, index) => (
                                        <SwiperSlide className={ProductDetailsStyles.slide} key={index}>
                                            <Image src={image} fluid onClick={() => changeImage(image)} />
                                        </SwiperSlide>
                                    ))
                                }
                            </Swiper>
                        </>
                    </Col>
                    <Col xl={6}>
                        <div className={ProductDetailsStyles.info}>
                            <div className={ProductDetailsStyles.sale}>
                                <FontAwesomeIcon icon={faTags} />
                                <p>SALE {product.sale_amount}% OFF</p>
                            </div>
                            <div>
                                <h2>{product.title}</h2>
                                <div className='d-flex align-items-center gap-3'>
                                    <Rating rate={productReviwe?.reviews.map(r => r.review.rating)} />
                                    <span className='text-secondary'>({productReviwe?.reviews.length} Reviews)</span>
                                </div>
                                <p className={ProductDetailsStyles.description}>{product.description}</p>
                            </div>
                        </div>
                        <div className={ProductDetailsStyles.details}>
                            <div>
                                <del className='fs-5 me-2 text-secondary fw-bold'>${Math.ceil(product.price / (1 - product.sale_amount / 100))}.00</del>
                                <span className='display-6 fw-bold'>${product.price}.00</span>
                            </div>
                            <div className={`${ProductDetailsStyles.features} mb-4`}>
                                <h4 className='text-capitalize'>features</h4>
                                <div>
                                    {
                                        product.features.map((feat, idx) => (
                                            <span className='d-block mb-2' key={idx}>{feat}</span>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className='d-flex align-items-center gap-4 flex-wrap'>
                                <div className={`${ProductDetailsStyles.numProduct} rounded-pill flex-shrink-0`}>
                                    <span onClick={() => setAmount(prev => Math.max(1, prev - 1))}>-</span>
                                    <span>{amount}</span>
                                    <span onClick={() => setAmount(prev => prev + 1)}>+</span>
                                </div>
                                <button
                                    className={`${ProductDetailsStyles.add} rounded-pill flex-shrink-0`}
                                    onClick={handleAddToCart}
                                >
                                    Add to Cart
                                </button>
                                <button 
                                onClick={() => handleAddToWishlist(product)}
                                className={`${ProductDetailsStyles.heart} flex-shrink-0`}
                                >
                                    <FontAwesomeIcon icon={faHeart} />
                                </button>
                            </div>
                        </div>
                        <div className={ProductDetailsStyles.data}>
                            <div className='mb-3 text-uppercase'>
                                <span className=' fw-bold'>sku : </span>
                                <span className=' text-secondary'>{product.sku}</span>
                            </div>
                            <div className='mb-3'>
                                <span className='text-capitalize fw-bold'>Category : </span>
                                <span className='text-uppercase text-secondary'>{product.category.name}</span>
                            </div>
                            <div className='text-capitalize'>
                                <span className='fw-bold'>Tags : </span>
                                <span className='text-secondary'>{product.tags.join(" ,")}</span>
                            </div>
                        </div>
                        <div className={`${ProductDetailsStyles.shippingReturn} d-flex gap-3 mt-4`}>
                            <div className='gap-2 d-flex align-items-center '>
                                <FontAwesomeIcon icon={faCarBurst} />
                                <span className='text-capitalize'>free shipping</span>
                            </div>
                            <div className='gap-2 d-flex align-items-center '>
                                <FontAwesomeIcon icon={faBoxOpen} />
                                <span className='text-capitalize'>easy returns</span>
                            </div>
                        </div>
                    </Col>
                </Row>
                
                <Row className="mt-5 gy-5 gx-xl-5 p-2">
                    <Col xl={5} className={`${ProductDetailsStyles.additionalInfo} p-4`}>
                        <h3>Additional Information:</h3>
                        <div>
                            {handleInfo(product.additional_information)}
                        </div>
                    </Col>
                    <Col xl={7}>
                        <h3>Total Reviews ({productReviwe?.reviews.length})</h3>
                        <div className='d-flex gap-4 justify-content-end my-4'>
                            <div
                                className={ProductDetailsStyles.rightArrow}
                                onClick={() => swiperRef.current.slideNext()}
                            >
                                <FontAwesomeIcon icon={faArrowRight} />
                            </div>
                            <div
                                className={ProductDetailsStyles.leftArrow}
                                onClick={() => swiperRef.current.slidePrev()}
                            >
                                <FontAwesomeIcon icon={faArrowLeft} />
                            </div>
                        </div>
                        <Swiper className='reviwes'
                            onSwiper={(swiper) => (swiperRef.current = swiper)}
                            slidesPerView={1}
                            spaceBetween={20}
                            pagination={{ clickable: true }}
                            modules={[Pagination]}
                        >
                            {
                                productReviwe.reviews.map(r => (
                                    <SwiperSlide key={r.review.id}>
                                        <div className={ProductDetailsStyles.reviwe}>
                                            <div className='d-flex gap-3 align-items-start '>
                                                <Image src={r.review?.image} fluid />
                                                <div>
                                                    <h4 >{r.review.username}</h4>
                                                    <div className='d-flex align-items-center'>
                                                        <Rating rate={r.review.rating} />
                                                        <span className={`mx-2 ${ProductDetailsStyles.pipe}`}> | </span>
                                                        <span className={ProductDetailsStyles.date}>{getCreationTime(r.review.createdAt)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <article>{r.review.comment}</article>
                                        </div>
                                    </SwiperSlide>
                                ))
                            }
                        </Swiper>
                    </Col>
                </Row>
                <div className={ProductDetailsStyles.comment}>
                    <h2>Write Comment</h2>
                    <form action="" className='mt-5' onSubmit={handleAddReviwe}>
                        <div className='d-flex gap-4 mb-4 flex-column flex-md-row'>
                            <input type="text" placeholder='Name' name='name' className='flex-grow-1 p-3 rounded-2' required />
                            <input type="email" placeholder='Email' name='email' className='flex-grow-1 p-3 rounded-2' required />
                        </div>
                        <div className='d-flex gap-4 mb-4 flex-column flex-md-row'>
                            <textarea id="" placeholder='Comment' name="comment"  className='flex-grow-1  rounded-2 p-3' required></textarea>
                            <div className="flex-grow-1 rounded-2 ">
                                {emojis.map((e) => (
                                    <FontAwesomeIcon
                                    key={e.id}
                                    icon={e.icon}
                                    className={`cursor-pointer ${emojiRating === e.id ? "text-warning" : "text-secondary"}`}
                                    onClick={() => setEmojiRating(e.id)}
                                    />
                                ))}
                            </div>

                        </div>
                        <button
                            className="rounded-pill px-4 mt-4 py-2">
                                Comment
                        </button>
                    </form>
                </div>
                <div className={ProductDetailsStyles.relatedProducts}>
                    <Title title="Related Products" />
                    <Subtitle subtitle="Customers also purchased" />
                </div>
                <Row className='mt-4 gy-3'>
                    {
                        relatedProducts.map(relatedProduct => (
                            <Col xs={12} md={6} lg={3} key={relatedProduct.id}>
                                {/* Use the new, self-contained Product component */}
                                <Product product={relatedProduct} />
                            </Col>
                        ))
                    }
                </Row>
            </Container>
        </div>
    )
}

export default ProductDetails