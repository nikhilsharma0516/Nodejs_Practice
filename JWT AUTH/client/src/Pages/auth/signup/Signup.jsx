import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router';
import './signup.css'
import { useState } from 'react';
function Signup() {
    const navigate=useNavigate()
    const [formData,setformData]=useState({
        email:"",
        name:"",
        password:""
    })
    const handleChange=(event)=>{
        const {name,value}=event.target;
        setformData({...formData,[name]:value})
    }
    const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(formData);
    try{
        const respone =await fetch("http://localhost:8000/user/signup",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(formData)
        })
        const result=await respone.json();
        console.log(result)
        navigate("/login")
    }
    catch (error){
        console.log(error);
    }
    finally{
        setformData({
            email:"",
            name:"",
            password:""
        })
    }
};
    return(
        <>
        <div className="form-container">
            <Form onSubmit={handleSubmit}>
            <h1 className='text-center'>Sign Up</h1>
             <div className='form-group'>
                <label><span className='text-center'>Enter your email</span>
                <input name="email" placeholder='Enter your email' type='email'
                    value={formData.email}
                    onChange={handleChange}
                />
                </label>
                <label><span className='text-center'>Enter your name</span>
                <input name="name" placeholder='Enter your name' type='text' 
                    value={formData.name}
                    onChange={handleChange}
                />
                </label>
                <label><span className='text-center'>Enter your password</span>
                <input name="password" placeholder='Enter your password' type='password'
                    value={formData.password}
                    onChange={handleChange}
                />
                </label>
             </div>
             <div className='flex flex-col justify-around'> 
             <h6 className='text-center'>Already have account</h6>
             
                <div className='flex justify-center items-center my-1.5'>
                    <Button  variant="dark" className='mx-1' type='submit'  >Signup</Button>
                    <Link to='/login'>                    
                    <Button  variant="dark" className='mx-1'>Login</Button>
                    </Link>
                </div>
             
             </div>
        </Form>
        </div>
        </>
    )
}
export default Signup;