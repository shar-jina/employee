import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { updateemployeeAPI } from '../Server/Allserver';


function Edit({employee,setupdateresp}) {
  console.log(employee);
  
  const[updatedetails,setupdatedetails]=useState({name:employee?.name,email:employee?.emaill,position:employee?.position,department:employee?.department,salary:employee?.salary})
  const [show, setShow] = useState(false);

  const handleClose = () => {
    setupdatedetails({name:employee?.name,email:employee?.email,position:employee?.position,department:employee?.department,salary:employee?.salary})
    setShow(false);}
  const handleShow = () =>{
        setupdatedetails({name:employee?.name,email:employee?.email,position:employee?.position,department:employee?.department,salary:employee?.salary})


     setShow(true);}
     const handleupdate=async()=>{
       const{name,email,position,department,salary}=updatedetails
    if(name && email && position && department && salary){

      try{
        const result=await updateemployeeAPI(employee._id,updatedetails)
        console.log(result);
        if(result.status==200){
          handleClose()
          setupdateresp()
        }
        

      }
       catch(err){
        console.log(err);
        

      }
    }
     }
  return (
    <div>
              <button style={{background:'pink'}} className='btn rounded p-2' onClick={handleShow}>update</button>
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
                <input value={updatedetails.name} onChange={(e)=>setupdatedetails({...updatedetails,name:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Name' /> <br />
            </div>
            <div className='p-2'>
              <input value={updatedetails.email} onChange={(e)=>setupdatedetails({...updatedetails,email:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Email' /> <br />
            </div>
            <div className='p-2'>
              <input value={updatedetails.position} onChange={(e)=>setupdatedetails({...updatedetails,position:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Position' /> <br />
            </div>
            <div className='p-2'>
              <input value={updatedetails.department} onChange={(e)=>setupdatedetails({...updatedetails,department:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Department' /> <br />
            </div>
            <div className='p-2'>
              <input value={updatedetails.salary} onChange={(e)=>setupdatedetails({...updatedetails,salary:e.target.value})} className='w-100 rounded p-2' type="text" placeholder='Salary' /> <br />
            </div>
           
            
          
            
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button onClick={handleupdate} variant="primary">Upload</Button>
        </Modal.Footer>
      </Modal>


      
    </div>
  )
}

export default Edit