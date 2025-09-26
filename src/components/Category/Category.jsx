import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import { fetchProducts } from '../../rtk/Slices/products-slice';
import { Col, Container, Row } from 'react-bootstrap';
import Product from '../Product/Product';
import CategoryStyles from "./Category.module.css"
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamation, faSliders } from '@fortawesome/free-solid-svg-icons';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Background from "../Background/Background"
import { useManualIntersection } from '../../Hooks/useManualIntersection';
function Category() {
    const [ref, isIntersecting] = useManualIntersection(0);
  
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const {slug} = useParams();
  const dispatch = useDispatch();
  const allProducts = useSelector(state => state.products);
  const [products , setProducts] = useState([]);
  const [finallProducts , setFinallProducts] = useState([]);
  const [price, setPrice] = useState([0 , 0]);
  const [priceRange, setPriceRange] = useState([0 , 0]);
  const [rate , setRate] = useState(0);
  const [brands , setBrands] = useState([]);
  const [selectedBrands , setSelectedBrands] = useState([]);
  const [btnSowed , setBtnShowed] = useState(false);
  const handlePrice = (event, newValue) => {
    setPrice(newValue);
  };
  const handleRate = (event , newValue) => {
    setRate(newValue);
  }

const handleBrands = (e) => {
  if(e.target.checked){
    setSelectedBrands(prev => [...prev , e.target.value])
  } else {
    let update = selectedBrands.filter(brand => brand !== e.target.value)
    setSelectedBrands(update);
  }
}



  useEffect(() => {
    dispatch(fetchProducts())
  }, [slug]);
useEffect(() => {
  const filtered = allProducts.filter(p => p.category.slug.toLowerCase() === slug.toLowerCase());
  setProducts(filtered);
  setFinallProducts(filtered);
  const filterBrands = filtered.map(p => p.brand);
  setBrands([...new Set(filterBrands)]);
  if (filtered.length > 0) {
    const prices = filtered.map(p => p.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    setPrice([min, max]);
    setPriceRange([min, max]);
  }
}, [allProducts]);
useEffect(() => {
if(isIntersecting){
  setBtnShowed(true)
}
else{
  setBtnShowed(false)
}
} ,[isIntersecting])
  useEffect(() => {
    let filtredProducts = products;
    
    if(selectedBrands.length > 0){
      filtredProducts = filtredProducts.filter(product => 
        selectedBrands.includes(product.brand)
      )
    }
    
    if(price[0] != 0 || price[1] != 0){
      filtredProducts = filtredProducts.filter(product => {
        if(product.price >= price[0] && product.price <= price[1]) return product;
      })
    }
    if(rate > 0){
      filtredProducts = filtredProducts.filter(product => {
        if(product.rate.reduce((prev , current) => prev + current)/product.rate.length >= rate) return product
      })
    }
    setFinallProducts(filtredProducts)
  },[selectedBrands , price , rate])
  return (
    <div className={CategoryStyles.products}>
      <Background name={slug} path={["home" , "shop" , slug]} />
      <Container>
          <Row>
            <Col xs={12} xl={9} >
              <h2 className={CategoryStyles.slug}>Our {slug}</h2>
              <Row className='g-4' ref={ref}>
                {
                  finallProducts.length > 0 ? finallProducts.map(product => (
                    <Col key={product.id} xs={12} md={6} lg={4} >
                      <Product product={product}/>
                    </Col>
                  )) : <div className={`${CategoryStyles.empty} d-flex flex-column align-items-center justify-content-center`}>
                    <p className='fs-3'>No Products Matched.</p>
                    <span className='fs-1'><FontAwesomeIcon icon={faExclamation}/></span>
                  </div>
                }
              </Row>
            </Col>
            <Col lg={3} className={`${CategoryStyles.sidebar} d-none d-xl-block`}>
              <div className={CategoryStyles.brands}>
                <h5>brands</h5>
                <form>
                    {
                      brands.map((brand , idx) => (
                        <div key={idx}>
                          <input type="checkbox" value={brand} className='form-check-input' onChange={handleBrands}/>
                          <label>{brand}</label>
                        </div>
                      ))
                    }
                </form>
              </div>
                <div className={CategoryStyles.price}>
                    <h5>Price </h5>
                    <Box>
                        <Slider
                          min={priceRange[0]}
                          max={priceRange[1]}
                          value={price}
                          onChange={handlePrice}
                          valueLabelDisplay="auto"
                        />
                    </Box>
                </div>
                <div className={CategoryStyles.rate}>
                  <h5>Rate </h5>
                  <Box>
                    <Slider
                      min={1}
                      max={5}
                      step={0.5}
                      defaultValue={5}
                      onChange={handleRate}
                      valueLabelDisplay="auto"
                    />
                  </Box>
                </div>
            </Col>
          </Row>
      </Container>
          <div className={`${CategoryStyles.offcanvas} d-block d-xl-none`}>
           {
            btnSowed &&  <button className={CategoryStyles.open} onClick={handleShow}>
                            <FontAwesomeIcon icon={faSliders}/>
                         </button>
           }
            <Offcanvas show={show} onHide={handleClose} className ={CategoryStyles.offcanvasBody} >
              <Offcanvas.Body >
                <h3>Filter</h3>
                <div className={CategoryStyles.brands}>
                <h5>brands</h5>
                <form>
                    {
                      brands.map((brand , idx) => (
                        <div key={idx}>
                          <input type="checkbox" value={brand} className='form-check-input' onChange={handleBrands}/>
                          <label>{brand}</label>
                        </div>
                      ))
                    }
                </form>
              </div>
                <div className={CategoryStyles.price}>
                    <h5>Price</h5>
                    <Box>
                        <Slider
                          min={priceRange[0]}
                          max={priceRange[1]}
                          value={price}
                          onChange={handlePrice}
                          valueLabelDisplay="auto"
                        />
                    </Box>
                </div>
                <div className={CategoryStyles.rate}>
                  <h5>Rate </h5>
                  <Box>
                    <Slider
                      min={1}
                      max={5}
                      step={0.5}
                      defaultValue={5}
                      onChange={handleRate}
                      valueLabelDisplay="auto"
                    />
                  </Box>
                </div>
              </Offcanvas.Body>
            </Offcanvas>
          </div>
      
    </div>
  )
}

export default Category
