import React, { useState } from 'react'
import ServerRec from '../server/ServerRec';
import { useNavigate } from 'react-router-dom';

const Bookticket = () => {

    const [id, setId] = useState();
    const [name, setName] = useState();
    const [age, setAge] = useState();
    const [seat, setSeat] = useState();
    const [gender, setGender] = useState();
    const [status, setstatus] = useState();
    const navigate=useNavigate();

    const savedetails=(e)=>{
        e.preventDefault();
        ServerRec.createProduct({id,name,age,seat,gender,status}).then(res=>navigate("/all"));
    }

    return (
        <div className='container'>
            <div className='card'>
                <div className='card-header' style={{backgroundColor:"#f21793ff", color:"white" }}>
                    <h2>Book Your Ticket</h2>
                </div>
                <div className='card-body'>
                    <form>
                        <div class="mb-4">
                            <div class="form-group row">
                                <label for="inputEmail3" class="col-sm-6 col-form-label">REGISTER ID</label>
                                <div class="col-sm-6">
                                    <input style={{backgroundColor:"#eee9eeff"}} type="text" class="form-control" id="inputEmail3" value={id} onChange={(e) => setId(e.target.value)} />
                                </div>
                            </div>
                        </div>
                        <div class="mb-4">
                            <div class="form-group row">
                                <label for="inputPassword3" class="col-sm-6 col-form-label">NAME</label>
                                <div class="col-sm-6">
                                    <input style={{backgroundColor:"#eee9eeff"}} type="text" class="form-control" id="inputPassword3" value={name} onChange={(e) => setName(e.target.value)} />
                                </div>
                            </div>
                        </div>
                        <div class="mb-4">
                            <fieldset class="form-group">
                                <div class="row">
                                    <legend class="col-form-label col-sm-6 pt-0">SELECT GENDER</legend>
                                    <div class="col-sm-6">
                                        <div class="form-check">
                                            <input style={{backgroundColor:"#eee9eeff"}} class="form-check-input" type="radio" name="gridRadios" id="gridRadios1" value="male" checked={gender === "male"}
                                                onChange={(e) => setGender(e.target.value)} />
                                            <label class="form-check-label" for="gridRadios1">
                                                MALE
                                            </label>
                                        </div>
                                        <div class="form-check">
                                            <input style={{backgroundColor:"#eee9eeff"}} class="form-check-input" type="radio" name="gridRadios" id="gridRadios2" value="female" checked={gender === "female"}
                                                onChange={(e) => setGender(e.target.value)} />
                                            <label class="form-check-label" for="gridRadios2">
                                                FEMALE
                                            </label>
                                        </div>
                                        <div class="form-check">
                                            <input style={{backgroundColor:"#eee9eeff"}} class="form-check-input" type="radio" name="gridRadios" id="gridRadios3" value="others" checked={gender === "others"}
                                                onChange={(e) => setGender(e.target.value)} />
                                            <label class="form-check-label" for="gridRadios3">
                                                OTHERS
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </fieldset>
                        </div>

                        <div class="mb-4">
                            <div class="form-group row">
                                <div class="col-sm-6">AGE</div>
                                <div class="col-sm-6">
                                    <input type="number" style={{backgroundColor:"#eee9eeff"}} class="form-control" id="inputEmail3" value={age} onChange={(e) => setAge(e.target.value)} />

                                </div>
                            </div>
                        </div>
                        <div class="mb-4">
                            <div class="form-group row">
                                <div class="col-sm-6">SEAT NUMBER</div>
                                <div class="col-sm-6">
                                    <input type="number" style={{backgroundColor:"#eee9eeff"}} class="form-control" id="inputEmail3" value={seat} onChange={(e) => setSeat(e.target.value)} />

                                </div>
                            </div>
                        </div>

                        <div class="mb-4">
                            <div class="form-group row">
                                <div class="col-sm-6">STATUS</div>
                                <div class="col-sm-6">
                                    <input type="text" style={{backgroundColor:"#eee9eeff"}} class="form-control" id="inputEmail3" value={status} onChange={(e) => setstatus(e.target.value)} />

                                </div>
                            </div>
                        </div>
                
                <div class="mb-4">
                    <div class="form-group row">
                           <div class="col-sm-5"></div>
                        <div class="col-sm-2">
                            <button class="btn btn-success" style={{backgroundColor:"#f5a124ff"}} onClick={savedetails}>SAVE DETAILS</button>
                        </div>
                           <div class="col-sm-5"></div>
                    </div>
                </div>
            </form>

        </div>
            </div >

        </div >
    )
}

export default Bookticket
