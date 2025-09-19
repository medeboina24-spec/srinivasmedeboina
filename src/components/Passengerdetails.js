import React, { useEffect, useState } from 'react'
import ServerRec from '../server/ServerRec';
import { useNavigate } from 'react-router-dom';
import { FaRegEdit, FaStreetView } from 'react-icons/fa';
import { MdDeleteForever } from 'react-icons/md';
import DataTable from 'react-data-table-component';

const Passengerdetails = () => {

const[details,setDetails]=useState([]);
const [filtertext,setFilterText]=useState("");
const navigate=useNavigate();
useEffect(()=>{
    ServerRec.getalldetails().then(res=>
        setDetails(res.data)
    )
},[]);

const deletebtn=(id)=>{
    ServerRec.deleteProduct(id).then((res)=>{
        setDetails((x)=>x.filter((ind)=>ind.id !==id))
    });
}
const editsbtn=(id)=>{
    navigate("/edit/"+id)
}
const viewbtn=(id)=>{
    navigate("/view/"+id)
}

const filterRecord =details.filter((item)=>item.name&&item.name.toLowerCase().includes(filtertext.toLowerCase()));


const col=[

{
    name:"ID",
    selector : row=>row.id,
    sortable:true
},
{
    name:"NAME",
    selector : row=>row.name,
    sortable:true
},
{
    name:"AGE",
    selector : row=>row.age,
    sortable:true
},
{
    name:"SEAT",
    selector : row=>row.seat,
    sortable:true
},
{
    name:"GENDER",
    selector : row=>row.gender,
    sortable:true
},
{
    name:"STATUS",
    selector : row=>row.status,
    sortable:true
},{
    name:"ACTIONS",
   cell : (row)=><div className='d-flex gap 2'>
  <button className='btn btn-sm btn-primary' style={{marginRight:10}} onClick={()=>editsbtn(row.id)}><FaRegEdit /></button>
  <button className='btn btn-sm btn-warning' style={{marginRight:10}} onClick={()=>viewbtn(row.id)}><FaStreetView /></button>
  <button className='btn btn-sm btn-danger' style={{marginRight:10}} onClick={()=>deletebtn(row.id)}><MdDeleteForever /></button>
   </div>
}
] 


  return (
    <div className='container'>
        <div className='card'>

            <div className='card-header' style={{backgroundColor:"#efe379ff"}}>
            <h2>Your Bus Passenger Details</h2>
        </div>

         <div className='card-body'  style={{backgroundColor:" #a1aa74ff"}} >
            <DataTable
            columns={col}
            data={filterRecord}
            pagination
            paginationPerPage={10}
            selectableRows
            subHeader
            subHeaderAlign='right'
            subHeaderComponent={
                <input
                type='text'
                placeholder='Search by any'
                className='form-control w-25'
                value={filtertext}
                onChange={(e)=>setFilterText(e.target.value)}
                />
            }
            />
            
        </div>

        </div>
      
    </div>
  )
}

export default Passengerdetails
