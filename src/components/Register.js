import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Services from '../services/Services';

const Register = () => {
    const navigate = useNavigate();
    const [id,setId]=useState();
    const[firstname,setFirstname]=useState("");
    const[lastname,setLastname]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[confirmpssword,setConfirmPassword]=useState();

    const saveRecord=(e)=>{
        e.preventDefault();
        Services.createRecord({id,firstname,lastname,email,password,confirmpssword}).then(navigate("/"));
    }
    return (
        <div>
            <div>
                <div className="container-fluid d-flex justify-content-center align-items-center" style={{
                    backgroundImage: 'url("https://media.istockphoto.com/id/2149903974/photo/blur-meeting-and-employees-for-discussion-in-office-working-and-job-for-creative-career.webp?a=1&b=1&s=612x612&w=0&k=20&c=RRM_iPhnj8N-yjoYUjVwODeIkD3laiokEbDMlUEM_2c=")',
                    height: "100vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}>
                    <div className='col-md-4' >
                        <div className="card" style={{ width: 500, height: 500 ,backgroundColor:'rgba(255,255,255,0.2)',backdropFilter:'blur(2px)'}}
                        >
                            <div className='card-header d-flex flex-column justify-content-center align-items-center' >
                                <h2>REGISTER FORM</h2>
                            </div>
                            <div className="card-body d-flex flex-column justify-content-between align-items-center" >
                                <form className='d-flex flex-column align-items-center' >
                                    <div className="form-group w-100 mb-4">

                                        <input type="text" class="form-control" id="exampleInputPassword1" placeholder="Employee Id" value={id} onChange={(e)=>setId(e.target.value)} />
                                    </div>
                                    <div className="form-group w-80 mb-4">
                                        <div className='row'>
                                            <div className='col-6'>
                                                <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="First name" value={firstname} onChange={(e)=>setFirstname(e.target.value)} /></div>
                                            <div className='col-6'>
                                                <input type="text" class="form-control" id="exampleInput" aria-describedby="emailHelp" placeholder="Last name" value={lastname} onChange={(e)=>setLastname(e.target.value)} /></div>
                                        </div>
                                    </div>
                                    <div className="form-group w-100 mb-4">

                                        <input type="email" class="form-control" id="exampleInputPassword1" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                                    </div>
                                    <div className="form-group w-100 mb-4">

                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}  />
                                    </div>
                                    <div className="form-group w-100 mb-4">

                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder="Confirm Password" value={confirmpssword} onChange={(e)=>setConfirmPassword(e.target.value)} />
                                    </div>
                                    <div className="form-check w-100 mb-4">
                                        <input class="form-check-input" type="checkbox" value="" id="defaultCheck1" />
                                        <label class="form-check-label" for="defaultCheck1">
                                            I accept the Terms of use & Privacy policy
                                        </label>
                                    </div>
                                    <div>
                                        <button className='btn btn-success' type='submit' onClick={saveRecord}>Register Now</button>
                                    </div>

                                </form>

                            </div>
                        </div>

                    </div >
                </div >
            </div >
        </div>
    )
}

export default Register
