import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ServerRec from '../server/ServerRec';

const ViewRec = () => {

    const { id } = useParams();
    const [name, setName] = useState();
    const [age, setAge] = useState();
    const [gender, setGender] = useState();
    const [seat, setSeat] = useState();
    const [status, setstatus] = useState();
    const navigate = useNavigate();

    useEffect(() => {
        ServerRec.getproductbyid(id).then((res) => {
            setName(res.data.name);
            setAge(res.data.age);
            setGender(res.data.gender);
            setSeat(res.data.seat);
            setstatus(res.data.status);
        })
    }, [id])

    const backbtn = (e) => {
        e.preventDefault();
        navigate("/all")
    }

    return (
        <div className='container'>
            <div className='card'>
                <div className='card-header' style={{ backgroundColor: "#f01919ff", color: "#ffffff" }}>
                    <h2>View Your Details</h2>
                </div>
                <div className='card-body' style={{ backgroundColor: "#cce3e6ff", color: "#0b0a0aff" }}>
                    <table className='table table-striped'>
                        <tr>
                            <td style={{ paddingTop: 10, paddingBottom: 10 }}>Your ID :</td>
                            <td>{id}</td>
                        </tr>
                        <tr>
                            <td style={{ paddingTop: 10, paddingBottom: 10 }}>Your NAME :</td>
                            <td>{name}</td>
                        </tr>
                        <tr>
                            <td style={{ paddingTop: 10, paddingBottom: 10 }}>Your AGE:</td>
                            <td>{age}</td>
                        </tr>
                        <tr>
                            <td style={{ paddingTop: 10, paddingBottom: 10 }}>Your GENDER:</td>
                            <td>{gender}</td>
                        </tr>
                        <tr>
                            <td style={{ paddingTop: 10, paddingBottom: 10 }}>Your SEAT :</td>
                            <td>{seat}</td>
                        </tr>
                        <tr>
                            <td style={{ paddingTop: 10, paddingBottom: 10 }}>Your STATUS:</td>
                            <td>{status}</td>
                        </tr>
                        <tr>
                            <td style={{ paddingTop: 10, paddingBottom: 10 }} colSpan="2" className="text-center" >
                                <button style={{ backgroundColor: "green", color: "white" }} className='btn btn-success' onClick={backbtn}>BACK</button>
                            </td>
                        </tr>

                    </table>
                </div>
            </div>
        </div>
    )
}

export default ViewRec
