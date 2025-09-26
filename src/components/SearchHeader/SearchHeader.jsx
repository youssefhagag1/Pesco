import React from 'react'
import MainLogo from '../MainLogo/MainLogo'
import SearchHeaderStyles from "./SearchHeader.module.css"
import SearchBar from '../SearchBar/SearchBar'
import CustomerService from '../CustomerService/CustomerService'
import { Container } from 'react-bootstrap'
function SearchHeader() {
  return (
    <div className={SearchHeaderStyles.main}>
        <Container>
          <div className={`d-flex gap-5 justify-content-between align-items-center py-3`}>
              <MainLogo/>
            <SearchBar/>
            <CustomerService/>
          </div>
      </Container>
    </div>
  )
}

export default SearchHeader
