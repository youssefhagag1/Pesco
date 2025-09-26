import React, { useEffect , useRef, useState } from 'react'
import CollectionStyles from "./Collection.module.css"
import { Col, Container, Image , Row } from 'react-bootstrap'
import Title from '../Title/Title'
import Subtitle from '../Subtitle/Subtitle'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../rtk/Slices/products-slice'
import Product from '../Product/Product'
import { useManualIntersection } from '../../Hooks/useManualIntersection'
function Collection() {
      const [ref, isIntersecting] = useManualIntersection(0);
    
        const btn1 = useRef();
    const btn2 = useRef();
    const btn3 = useRef();
    const dispatch = useDispatch();
    const products = useSelector(state => state.products);
    const [showedProducts , setShowedProducts] = useState([]);
    const [currentItem, setCurrentItem] = useState(btn1);
    useEffect(() => {
        dispatch(fetchProducts())
    } , [])


    const show = (btn) => {
        setCurrentItem(btn);
        if(btn == btn1){
          setShowedProducts(products.slice(0 , 8))
        }else if(btn == btn2){
            setShowedProducts(products.slice(8 , 16))
        }else{
                        setShowedProducts(products.slice(16 , 24))
        }
    }
    useEffect(() => {
        setShowedProducts(products.slice(0 , 8))
    } , [products])
    useEffect(() => {
        [btn1 , btn2 , btn3].forEach(btn => {
            if(btn.current.classList.contains(CollectionStyles.active)){
                btn.current.classList.remove(CollectionStyles.active)
            }
        })
        currentItem.current.classList.add(CollectionStyles.active)
    } , [currentItem])
  return (
    <div className={`${CollectionStyles.collection} overflow-hidden`}>
        <Container>
            <div className='d-flex justify-content-center flex-wrap  gap-4 justify-content-lg-between'>
                <div className='text-center text-lg-start'>
                    <Title title="Feature Products" />
                    <Subtitle subtitle="Our Features Collection" />
                </div>
                <div ref={ref} className={`${CollectionStyles.items} mb-3 ${isIntersecting ? CollectionStyles.getFromRight : CollectionStyles.moveRight}`}>
                    <button ref={btn1} onClick={() => show(btn1)}>best sellers</button>
                    <button ref={btn2} onClick={() => show(btn2)}>New Products</button>
                    <button ref={btn3} onClick={() => show(btn3)}>Sale Products</button>
                </div>
            </div>
                <Row ref={ref} className={`${CollectionStyles.products} mt-3 gy-4 ${isIntersecting ? CollectionStyles.getFromBottom : CollectionStyles.moveBottom}`}>
                    {
                        showedProducts.map(product => (
                            <Col xs={12} md={6} lg={3}>
                                <Product product={product}/>
                            </Col>
                        ))
                    }
                </Row>
        </Container>
    </div>
  )
}

export default Collection
