import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Services1 from '../services/Services1';

const Altlogin = () => {
 const navigate = useNavigate();
    const [id, setId] = useState();
    const [password, setPassword] = useState();

    
        const Altlogin = (e) => {
            e.preventDefault();
            Services1.getAllRecords().then((res) => {
                const users = res.data;
                const found = users.find((user) => user.id === id && user.password === password);
                if (found) {
                    navigate("/Home")
                } else {
                    alert("wrong crednentials")
                }
            })
        }
        const forgotAltRecord = (e) => {
            e.preventDefault();
            navigate("/Altforgot")
        }
    
        const AltRegister = (e) => {
            e.preventDefault();
            navigate("/Altregister")
        }
        

  return (
    <div>
       <div className=" d-flex justify-content-center align-items-center" style={{
                backgroundImage: 'url("https://images.unsplash.com/32/Mc8kW4x9Q3aRR3RkP5Im_IMG_4417.jpg?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
                height: "100vh",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}>
                <div className='col-md-4'>
                    <div className="card" style={{ width: 500, height: 450, backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(2px)' }}>
                        <div className='card-header d-flex flex-column justify-content-center align-items-center' style={{backgroundColor:"#7a6f6fff",color:"white"}}>
                            <h2> ALT LOGIN</h2>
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
                                        <div className=' col-4'   style={{ color: "black", cursor: "pointer", textDecoration: "underline" }} onClick={forgotAltRecord}>
                                            Forgot Password
                                        </div>
                                    </div>
                                </div>
                                <button className='btn btn-dark w-100 mb-4' onClick={Altlogin}>LOGIN</button>
                                <div className="form-group W-80 mb-4 ">
                                    Don't have an account?  <span
                                        style={{ color: "black", cursor: "pointer", textDecoration: "underline" }}
                                        onClick={AltRegister} >
                                        Register
                                    </span>
                                </div>
                            </form>

                        </div>
                    </div>

                </div >
            </div >
    </div>
  )
}

export default Altlogin
