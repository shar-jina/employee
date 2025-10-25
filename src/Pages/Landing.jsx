import React, {  useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addemployeeAPI, deleteemployeeAPI, getemployeeAPI } from '../Server/Allserver';
import Edit from '../Component/Edit'





function Landing() {
    const [addemployee,setaddemployee]=useState({name:"",email:"",position:"",department:"",salary:""})
    const[getdetails,setgetdetails]=useState([])
    const[updateresp,setupdateresp]=useState({})
    console.log(addemployee);
    
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
  
  getemployee()
}, [updateresp])

  const handleupload=async()=>{
    const{name,email,position,department,salary}=addemployee
    if(name && email && position && department && salary){
      try{
        const result=await addemployeeAPI(addemployee)
        console.log(result);
        if(result.status==200){
          handleClose()
          getemployee()
        }
        else{
          alert("please fill the form")
        }
        

      }
      catch(err){
        console.log(err);
        

      }
    }
  }
  const getemployee=async(employee)=>{
    try{
      const result=await getemployeeAPI(employee)
      console.log((result));
      if(result.status==200){
        setgetdetails(result.data)


      }
      

    }
     catch(err){
        console.log(err);
        

      }

  }
  const handledelete=async(id)=>{
    try{
      const result=await deleteemployeeAPI(id)
      console.log(result);
      if(result.status==200){
        getemployee()
        
      }
      

      

    }
     catch(err){
        console.log(err);
        

      }
  }

  return (
    <div>
      <div className='d-flex align-items-center justify-content-center mt-5 p-5'>
        <input className='p-2 rounded' type="text" placeholder='search project here..' />

      </div>
        <div className='p-5 mt-5 d-flex alignitems-center justify-content-start'>
            <h3 style={{color:'blue'}}>ADD EMPLOYEE</h3>
            <button onClick={handleShow} style={{background:'pink'}} className='btn rounded p-2 ms-2'>+</button>
            
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Modal title</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h5>Please fill the following Field</h5>
          <div className='border border-2 border-primary rounded p-3'>
            <div className='p-2'>
                <input onChange={(e)=>setaddemployee({...addemployee,name:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Name' /> <br />
            </div>
            <div className='p-2'>
              <input onChange={(e)=>setaddemployee({...addemployee,email:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Email' /> <br />
            </div>
            <div className='p-2'>
              <input onChange={(e)=>setaddemployee({...addemployee,position:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Position' /> <br />
            </div>
            <div className='p-2'>
              <input onChange={(e)=>setaddemployee({...addemployee,department:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Department' /> <br />
            </div>
            <div className='p-2'>
              <input onChange={(e)=>setaddemployee({...addemployee,salary:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Salary' /> <br />
            </div>
           
            
          
            
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button onClick={handleupload} variant="primary">Upload</Button>
        </Modal.Footer>
      </Modal>
        </div>
           <div className='d-flex align-items-center justify-content-center   m-5'>
       { getdetails.length>0?
         
           <table className='table mt-2' >
         <thead>
           <tr>
            <th>si.no</th>
            <th>Name</th>
            <th>Email</th>
            <th>position</th>
            <th>department</th>
            <th>salary</th>

          </tr>
         </thead>
         <tbody>
          
          {  getdetails.map((pro,index)=>(
             <tr>
                <td>{index+1}</td>
                <td>{pro.name}</td>
                <td>{pro.email}</td>
                <td>{pro.position}</td>
                <td>{pro.department}</td>
                <td>{pro.salary}</td>



                <td>
                  <button onClick={()=>handledelete(pro._id)}  className='btn'><i class="fa-solid fa-trash text-danger"></i></button>
                </td>
                <td>
                  <Edit employee={pro} setupdateresp={setupdateresp} />
                </td>
              </tr>
          ))
             }
            
          
         </tbody>
        </table>:
        <div>
            <p>no student details uploaded</p>
        </div>
        }

        
       
      <div>
        
      </div>
      
      </div>

    </div>
  )
}

export default Landing