import React, { useEffect, useState } from 'react'
import Services from '../services/Services';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
    const navigate=useNavigate();
    const[id,setId]=useState();
    const[firstname,setFirstname]=useState();
    const[lastname,setLastname]=useState();
    const[email,setEmail]=useState(); 
        const[password,setPassword]=useState();
        const[confirmpassword,setConfirmPassword]=useState();
       
       
        const changePassword=(e)=>{
            e.preventDefault();
            Services.updateRecord(id,{id,firstname,lastname,email,password,confirmpassword}).then(()=>navigate("/"))
        }
        
         useEffect(() => {
  
    Services.getAllRecords().then((res) => {
        
      const user = res.data.find((u) => u.id === id);
      if (user) {
        setFirstname(user.firstname);
        setLastname(user.lastname);
        setEmail(user.email);
      
    }});
  
}, [id]);


          
    return (
        <div>
            <div>
                <div>
                    <div className="container-fluid d-flex justify-content-center align-items-center" style={{
                        backgroundImage: 'url("https://www.shutterstock.com/image-photo/black-forest-germany-dark-4k-600nw-2344734107.jpg")',
                        height: "100vh",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}>
                        <div className='col-md-4' >
                            <div className="card" style={{ width: 500, height: 350, backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(2px)' }}
                            >
                                <div className='card-header d-flex flex-column justify-content-center align-items-center' style={{backgroundColor:"rgba(85, 82, 82, 1)",color:"#f3f7f7ff"}} >
                                    <h2>Change Password</h2>
                                </div>
                                <div className="card-body d-flex flex-column justify-content-between align-items-center" >
                                    <form className= ' container d-flex flex-column align-items-center' >
                                        <div className="form-group w-100 mb-4 mt-4">

                                            <input type="text" class="form-control" id="exampleInputPassword1" placeholder="id" value={id} onChange={(e) => setId(e.target.value)} />
                                        </div>
                                       <div className="form-group w-100 mb-4">

                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}  />
                                    </div>
                                    <div className="form-group w-100 mb-4">

                                        <input type="password" class="form-control" id="exampleInputPassword1" placeholder="Confirm Password"  value={confirmpassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                                    </div>
                                    <button onClick={changePassword}>CHANGE</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword
