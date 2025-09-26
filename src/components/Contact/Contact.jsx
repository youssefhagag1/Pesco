import React from 'react'
import ContactStyles from "./Contact.module.css"
import Background from '../Background/Background'
import { Col, Container, Row , Image} from 'react-bootstrap'
import img from "../../assets/images/text-img.png"
import axios from 'axios'
import { data } from 'react-router-dom'
import Swal from 'sweetalert2'
function Contact() {
  const handleSubmit = e => {
    e.preventDefault();
    const res = axios.post(`${import.meta.env.VITE_API_URL}/contact` , {
      name : e.target.name.value,
      email : e.target.email.value,
      message : e.target.message.value,
    }).then(res => {
     Swal.fire({
      title: "Your Message Sended!",
      icon: "success",
      iconColor: "#F7941F",      
      confirmButtonColor: "#13172B", 
      draggable: true
    });
    }).catch(_ => {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: 'Retray Again'
      });
    })
  }
  return (
    <div>
      <Background name={"contact"} path={["Home" , "contact"]}/>
      <Container>
        <Row className=' justify-content-evenly p-3 p-lg-0'>
            <Col lg={8} className={`${ContactStyles.form} p-4 p-lg-5`}>
            <h2 className='text-capitalize mb-5'>Get in touch</h2>
                    <form  onSubmit={handleSubmit} >
                        <div className='d-flex gap-4 mb-4 flex-column flex-md-row'>
                            <input type="text" placeholder='Name' name='name' className='flex-grow-1  p-3 rounded-2' required />
                            <input type="email" placeholder='Email' name='email' className='flex-grow-1 p-3 rounded-2' required />
                        </div>
                        <textarea rows={14} placeholder='Message' name="message"  className='w-100 rounded-2 p-3' required></textarea>
                        <button
                            className="rounded-pill px-5 mt-4 py-2">
                                Send
                        </button>
                </form>

            </Col>
            <Col lg={3} className='d-none d-lg-block'>
                <div>
                    <Image src={img} fluid/>
                </div>
            </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Contact
