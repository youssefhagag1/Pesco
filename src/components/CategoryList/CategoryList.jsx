import React, { useEffect } from 'react'
import CategoryListStyles from "./CategoryList.module.css"
import shirt from "../../assets/images/shirt.png"
import { Image } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '../../rtk/Slices/categories-slice'
import { Link, useNavigate } from 'react-router-dom'
function CategoryList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const categories = useSelector(state => state.categories);
  useEffect(() => {
    dispatch(fetchCategories())
  }, [])
  return (
    <div className={`  rounded  ${CategoryListStyles.categories}`}>
      <ul>
      {
        categories.map(category => (
        <li key={category.id}>
            <Link to={`/shop/${category.slug}`}>
              <Image src={category.image} alt="shirt" />
              <span>{category.name}</span>
            </Link>
        </li>
        ))
      }
      </ul>
    </div>
  )
}

export default CategoryList
