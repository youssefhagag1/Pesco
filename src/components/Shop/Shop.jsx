import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../../rtk/Slices/products-slice";
import { fetchCategories } from "../../rtk/Slices/categories-slice";
import ShopStyles from "./Shop.module.css";
import { Container, Row, Col, Image } from "react-bootstrap";
import Product from "../Product/Product";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDoubleLeft, faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";
import ShopNow from "../ShopNow/ShopNow"
import saleImage from "../../assets/images/sale.png"
import Background from "../Background/Background";
function Shop() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories);
  const products = useSelector((state) => state.products);

  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const page = parseInt(searchParams.get("page")) || 1;
  const limit = 9;

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts()); 
  }, []);

  useEffect(() => {
      setFilteredProducts(products);
  }, [products]);

  const handleShowedProducts = (e) => {
    const value = e.target.value.toLowerCase();
    let updated = [...selectedCategories];

    if (e.target.checked) {
      updated.push(value);
    } else {
      updated = updated.filter((cat) => cat !== value);
    }

    setSelectedCategories(updated);

    if (updated.length === 0) {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((product) =>
          updated.includes(product.category.slug.toLowerCase())
        )
      );
    }

    setSearchParams({ page: 1 }); 
  };

  // pagination
  const totalPages = Math.ceil(filteredProducts.length / limit);
  const offset = (page - 1) * limit;
  const currentProducts = filteredProducts.slice(offset, offset + limit);

  const handlePagination = () => {
    const pagination = [];

    if (page > 1) {
      pagination.push(
        <button key="prev" onClick={() => setSearchParams({ page: page - 1 })}>
          <FontAwesomeIcon icon={faAngleDoubleLeft} />
        </button>
      );
    }

    for (let i = 1; i <= totalPages; i++) {
      pagination.push(
        <button
          key={i}
          onClick={() => setSearchParams({ page: i })}
          className={page === i ? ShopStyles.active : ""}
        >
          {i}
        </button>
      );
    }

    if (page < totalPages) {
      pagination.push(
        <button key="next" onClick={() => setSearchParams({ page: page + 1 })}>
          <FontAwesomeIcon icon={faAngleDoubleRight}/>
        </button>
      );
    }

    return <div className={ShopStyles.pagination}>{pagination}</div>;
  };

  

  return (
    <div className={ShopStyles.shop}>
      <Background name={"shop "} path={["home" , "shop"]}/>
      <Container>
        <Row className="g-4">
          <Col xs={12} xl={9}>
            <Row className="g-4">
              {currentProducts.map((product) => (
                <Col key={product.id} xs={12} md={6} lg={4}>
                  <Product product={product} />
                </Col>
              ))}
              <div>{handlePagination()}</div>
            </Row>
          </Col>
          <Col xs={12} xl={3} className={ShopStyles.filter}>
            <form>
              <h4>Product Categories</h4>
              {categories.map((category) => (
                <div key={category.id}>
                  <input
                    type="checkbox"
                    class="form-check-input"
                    value={category.slug}
                    id={category.id}
                    onChange={handleShowedProducts}
                  />
                  <label htmlFor={category.id}>{category.name}</label>
                </div>
              ))}
            </form>
            <div className={`d-none d-xl-block ${ShopStyles.sale}`}>
              <div>
                <h5>big sale</h5>
                <div>
                  <span>40%</span>
                  <p>off each products</p>
                </div>
                <ShopNow/>
              </div>
              <Image  src={saleImage} alt="sale image"/>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Shop;
