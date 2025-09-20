import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Services from '../services/Services';

const Login = () => {
    const navigate = useNavigate();
    const [id, setId] = useState();
    const [password, setPassword] = useState();


    const login = (e) => {
        e.preventDefault();
        Services.getAllRecords().then((res) => {
            const users = res.data;
            const found = users.find((user) => user.id === id && user.password === password);
            if (found) {
                navigate("/Home")
            } else {
                alert("wrong crednentials")
            }
        })
    }
    const forgorRecord = (e) => {
        e.preventDefault();
        navigate("/Forgot")
    }

    const Register = (e) => {
        e.preventDefault();
        navigate("/Register")
    }
    

    return (
        <div>
            <div className=" d-flex justify-content-center align-items-center" style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1650335972383-72b2689e2b0b?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
                height: "100vh",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}>
                <div className='col-md-4'>
                    <div className="card" style={{ width: 500, height: 450, backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(2px)' }}>
                        <div className='card-header d-flex flex-column justify-content-center align-items-center' >
                            <h2>LOGIN FORM</h2>
                        </div>
                        <div className="card-body d-flex flex-column justify-content-between align-items-center" >
                            <form className=' container-fluid d-flex flex-column align-items-center'>
                                <div className="form-group w-100 mb-4 mt-5">

                                    <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter username" value={id} onChange={(e) => setId(e.target.value)} />

                                </div>
                                <div className="form-group w-100 mb-4">

                                    <input type="password" class="form-control" id="exampleInputPassword1" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                </div>
                                <div className="form-check w-100 mb-4">
                                    <div className='row'>
                                        <div className='col-4'>
                                            <input class="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                            <label class="form-check-label" for="defaultCheck1">
                                                Remember Me
                                            </label></div>
                                        <div className='col-4'> </div>
                                        <div className=' col-4'   style={{ color: "black", cursor: "pointer", textDecoration: "underline" }} onClick={forgorRecord}>
                                            Forgot Password
                                        </div>
                                    </div>
                                </div>
                                <button className='btn btn-secondary w-100 mb-4' onClick={login}>LOGIN</button>
                                <div className="form-group W-80 mb-4 ">
                                    Don't have an account?  <span
                                        style={{ color: "black", cursor: "pointer", textDecoration: "underline" }}
                                        onClick={Register} >
                                        Register
                                    </span>
                                </div>
                            </form>

                        </div>
                    </div>

                </div >




              

            </div >
        </div >

    )
}

export default Login
