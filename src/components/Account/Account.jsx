import React, { useEffect } from 'react'
import AccountStyles from "./Account.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../../rtk/Slices/login-slice';
import { Image } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
function Account() {
    const {id} = JSON.parse(localStorage.getItem("user"))
    const {user} = useSelector(state => state.login);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchUsers(id));
    } , [user])
    const addPhone = async e => {
        e.preventDefault();
        const res = await axios.patch(`${import.meta.env.VITE_API_URL}/users/${user.id}` , {
            phone : e.target.phone.value
        })
        console.log(res.data)
    }
    if(!user) return null;
  return (
    <div className={`d-flex justify-content-center mt-2 mt-md-0 align-items-start align-items-md-center ${AccountStyles.acc}`}>
      <div className='bg-white shadow-sm rounded-4 '>
        <Image src={user.avatar} className='mx-auto d-block mb-4'/>
        <div className='d-flex justify-content-between border-bottom pb-3 mb-3'>
            <span className='text-capitalize text-secondary'>username</span>
            <span className='fw-bold'>{user.username}</span>
        </div>
        <div className='d-flex justify-content-between border-bottom pb-3 mb-3'>
            <span className='text-capitalize text-secondary'>email</span>
            <span className='fw-bold'>{user.email}</span>
        </div>
        {
            user?.phone ?
                (
                    <div className='d-flex justify-content-between '>
                        <span className='text-capitalize text-secondary'>Phone</span>
                        <span className='fw-bold'>{user.phone}</span>
                    </div> 
                )
                :
                (
                    <form onSubmit={addPhone} className={`d-flex flex-column gap-3 gap-md-5 flex-md-row justify-content-between align-items-md-center  ${AccountStyles.phone}`}>
                        <label htmlFor="" className='text-capitalize text-secondary'>Phone</label>
                        <input type="text" name='phone' className='rounded-1 flex-grow-1 px-3 py-2'/>
                        <button className='rounded-1 text-white border-0 '>
                            <FontAwesomeIcon icon={faPaperPlane}/>
                        </button>
                    </form>
                )
        }
      </div>
    </div>
  )
}

export default Account
