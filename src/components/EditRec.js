import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ServerRec from '../server/ServerRec';

const EditRec = () => {
    const { id } = useParams();
    const [name, setName] = useState();
    const [age, setAge] = useState();
    const [gender, setGender] = useState();
    const [seat, setSeat] = useState();
    const [status, setStatus] = useState();
    const navigate = useNavigate();

    useEffect(()=>{
        ServerRec.getproductbyid(id).then((rec)=>{
            setName(rec.data.name);
            setAge(rec.data.age);
            setGender(rec.data.gender);
            setSeat(rec.data.seat);
            setStatus(rec.data.status);
        })

    },[id])
    const updatebtn=(e)=>{
        e.preventDefault();
ServerRec.updateProduct(id,{id,name,age,gender,seat,status}).then((res)=>{
            navigate("/all");
    })};

    return (
        <div className='container'>
            <div className='card'>
                <div className='card-header' style={{backgroundColor:"#3698faff", color:"white"}} >
                    <h2>Update Your Details</h2>
                </div>
                <div className='card-body'>
                    <form>
                        <div class="mb-3">
                            <label for="name" class="form-label">NAME</label>
                            <input type="text" class="form-control" id="pname" style={{backgroundColor:"#eee9eeff"}} value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div class="mb-3">
                            <label for="age" class="form-label">AGE</label>
                            <input type="text" class="form-control" id="page"  style={{backgroundColor:"#eee9eeff"}} value={age} onChange={(e) => setAge(e.target.value)} />
                        </div>
                        <div class="mb-3">
                            <label for="seat" class="form-label">SEAT</label>
                            <input type="number" class="form-control" id="page"  style={{backgroundColor:"#eee9eeff"}} value={seat} onChange={(e) => setSeat(e.target.value)} />
                        </div>

                        <div class="mb-3">
                            <label for="gender" class="form-label">GENDER</label>
                            <input type="text" class="form-control" id="page"  style={{backgroundColor:"#eee9eeff"}} value={gender} onChange={(e) => setGender(e.target.value)} />
                        </div>

                        <div class="mb-3">
                            <label for="status" class="form-label">STATUS</label>
                            <input type="text" class="form-control" id="pstatus"  style={{backgroundColor:"#eee9eeff"}} value={status} onChange={(e) => setStatus(e.target.value)} />
                        </div>

                        <button className='btn btn-success' onClick={updatebtn} style={{backgroundColor:"#f1b708ff"}}>UPDATE</button>
                    </form>
                </div >
            </div >

        </div >
    )
}

export default EditRec
