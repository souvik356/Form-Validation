import { useState } from "react"

const Form = ()=>{
  const [response,setResponse] = useState({
    firstName:'',
    lastName:'',
    mobile:'',
    password:''
  })

  const [errorObj,setErrorObj] = useState({
    firstName:'',
    lastName:'',
    mobile:'',
    password:''
  })
  const handleChange = (e)=>{
    const {name,value} = e.target
    // console.log(name,value)
    setResponse((preve)=>{
      return{
        ...preve, [name]: value
      }
    })
    validate(name,value)
  }
  const validate = (name,value)=>{
    let mssg = ""
    switch(name){
      case "firstName": 
      if(!value.trim() || value.length<5) mssg = "Invalid input for First name"
       break
      case "lastName": 
      if(!value.trim() || value.length<3) mssg = "Invalid input for last name"
      break
      case "mobile": 
      if((!value.trim() || (!/^[0-9]{10}$/.test(value)))) mssg = "Mobile number must be 10 digits"
      break
      case "password": 
      if(value.length<8) mssg = "Password must be greater than 8"
      break
      default:
        break
    }
    setErrorObj((preve)=>{
      return{
        ...preve,[name]:mssg
      }
    })
  }
  const onValidate = ()=>{
    let error = {}
    if(!response.firstName.trim() || response.firstName.length < 5){
      error.firstName = "Please enter valid first name"
    }
    if(!response.lastName.trim() || response.lastName.length < 3){
      error.lastName = "Please enter valid last name"
    }
    if(!response.mobile.trim() || response.mobile.length < 10) {
      error.mobile = "Please enter valid mobile number"
    }
    if(!response.password.trim() || response.password.length < 8){
      error.password = "Please enter valid Password"
    }
    setErrorObj(error)

    return Object.keys(error).length === 0
  }
  const handleSubmit = ()=>{
    if(onValidate()){
      setErrorObj({
        firstName:'',
        lastName:'',
        mobile:'',
        password:''
      })
      setResponse({
        firstName:'',
        lastName:'',
        mobile:'',
        password:''
      })
      console.log(response)
      alert("Form submiited successfully")
    }
  }


  console.log(errorObj)
  return(
    <>
      <div className='form-container'>
         <div className='form'>
           <h3>Form-Validation</h3>
           <div style={{display:'flex',alignItems:'center',gap:'5px'}}>
              <p>First Name:-</p>
              <input name="firstName" value={response.firstName} placeholder='Enter your First name' onChange={handleChange}/>
    
           </div>
           <div><p style={{fontSize:'10px',color:'red'}}>{errorObj.firstName}</p></div>
              
           <div style={{display:'flex',alignItems:'center',gap:'5px'}}>
              <p>Last Name:-</p>
              <input name='lastName' value={response.lastName} placeholder='Enter your Last Name' onChange={handleChange} />
           </div>
           <div><p style={{fontSize:'10px',color:'red'}}>{errorObj.lastName}</p></div>
           <div style={{display:'flex',alignItems:'center',gap:'5px'}}>
              <p>Mobile:-</p>
              <input name='mobile' value={response.mobile} placeholder='Enter your Mobile Number' onChange={handleChange}/>
           </div>
           <div><p style={{fontSize:'10px',color:'red'}}>{errorObj.mobile}</p></div>
           <div style={{display:'flex',alignItems:'center',gap:'5px'}}>
              <p>Password:-</p>
              <input name='password' value={response.password} placeholder='Enter your Password' onChange={handleChange}/>
           </div>
           <div><p style={{fontSize:'10px',color:'red'}}>{errorObj.password}</p></div>
           <button onClick={handleSubmit}>Submit</button>
         </div>
      </div>
    </>
  )
}

export default Form