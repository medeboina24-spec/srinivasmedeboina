import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();
    return (
        <div className="container-fluid d-flex justify-content-center align-items-center" style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1432821596592-e2c18b78144f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
            height: "100vh",
            backgroundSize: "cover",
            backgroundPosition: "center"
        }}>
           
            <div className='col-md-4 me-5'>
                <div className="card" style={{ width: 500, height: 450, backgroundColor: 'rgba(55, 61, 58, 0.2)', backdropFilter: 'blur(2px)' }}>



                    <div className='card-header d-flex flex-column justify-content-center align-items-center' style={{ backgroundColor: "#3f4541ff", color: "white" }}>
                        <h2>Log in AS a Employee</h2>
                    </div>
                    <div className="card-body d-flex flex-column justify-content-center align-items-center" style={{ color: "white" }}>

                        <h4>If you are Existed User</h4>
                        <button className='btn btn-secondary my-2 w-50' onClick={() => navigate('/Login')}>

                            LOGIN

                        </button>
                        <br></br>
                        <h4>If you are New User</h4>
                        <button className='btn btn-dark my-2 w-50' onClick={() => navigate('/Register')}>
                            REGISTER
                        </button>

                    </div>

                </div>
            </div>




            <div className='col-md-4'>
                <div className="card" style={{ width: 500, height: 450, backgroundColor: 'rgba(48, 52, 50, 0.2)', backdropFilter: 'blur(2px)' }}>



                    <div className='card-header d-flex flex-column justify-content-center align-items-center' style={{ backgroundColor: "#3e4540ff", color: "white" }}>
                        <h2>Log in AS a ALT</h2>
                    </div>
                    <div className="card-body d-flex flex-column justify-content-center align-items-center" style={{ color: "white" }}>

                        <h4>If you are Existed User</h4>
                        <button className='btn btn-secondary my-2 w-50' onClick={() => navigate('/Altlogin')}>

                            LOGIN

                        </button>
                        <br></br>
                        <h4>If you are New User</h4>
                        <button className='btn btn-dark my-2 w-50' onClick={() => navigate('/Altregister')}>
                            REGISTER
                        </button>

                    </div>

                </div>
            </div>

        </div>
    )
}

export default Navbar
