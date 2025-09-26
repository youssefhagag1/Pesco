import React, { useEffect } from 'react'
import ProfileStyles from "./Profile.module.css"
import { Container , Row , Col , Image} from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers, logout } from '../../rtk/Slices/login-slice'
import { getOrder } from '../../rtk/Slices/orders-slice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCarBurst, faHistory, faSignOut } from '@fortawesome/free-solid-svg-icons'
import { faUser } from '@fortawesome/free-regular-svg-icons'
import { Link, Outlet, useNavigate } from 'react-router-dom'
function Profile() {
    const navigate = useNavigate();
    const {id} = JSON.parse(localStorage.getItem("user"))
    const {user} = useSelector(state => state.login);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchUsers(id))
    } , [])
    const handleLogout = () => {
        localStorage.removeItem("user");
        dispatch(logout());
        navigate("/");
        }
    if( !user) return null;
  return (
        <div className={ProfileStyles.profile}>
            <aside className={`${ProfileStyles.side} d-none d-md-block`}>
                    <div className={`${ProfileStyles.userInfo} border-bottom pb-3 mb-4`}>
                        <Image src={user.avatar}/>
                        <h5 className='mt-3'>{user.username}</h5>
                    </div>
                    <div className={ProfileStyles.chooses}>
                        <Link to={"account"} >
                            <FontAwesomeIcon icon={faUser}/>
                            <span>Account Detalis</span>
                        </Link>
                        <Link to={"history"}>
                            <FontAwesomeIcon icon={faHistory}/>
                            <span>Order History</span>
                        </Link>
                        <Link to={"shippedProducts"}>
                            <FontAwesomeIcon icon={faCarBurst}/>
                            <span>Shipped Products</span>
                        </Link>
                        <div onClick={handleLogout} >
                            <FontAwesomeIcon icon={faSignOut}/>
                            <span>Logout</span>
                        </div>
                    </div>
                </aside>
                <aside className={`${ProfileStyles.sideSmall} d-md-none d-block`}>
                    <Image src={user.avatar} fluid/>
                    <div className={`${ProfileStyles.chooses} mt-4`}>
                        <Link to={"account"} className='justify-content-center'><FontAwesomeIcon icon={faUser}/></Link>
                        <Link to={"history"} className='justify-content-center '><FontAwesomeIcon icon={faHistory}/></Link>
                        <Link to={"shippedProducts"} className='justify-content-center'><FontAwesomeIcon icon={faCarBurst}/></Link>
                        <div onClick={handleLogout} className='justify-content-center border-top w-100'><FontAwesomeIcon icon={faSignOut}/></div>
                    </div>
                </aside>
            <div className={ProfileStyles.content}>
                <Outlet/>
            </div>
        </div>
  )
}

export default Profile
