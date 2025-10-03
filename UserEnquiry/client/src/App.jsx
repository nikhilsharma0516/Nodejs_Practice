import { Button, Checkbox, Label, TextInput, Textarea } from "flowbite-react";
import EnquiryTable from "./Table";
import axios from "axios";
import { useState } from "react";
 import { ToastContainer, toast } from 'react-toastify';
import { useEffect } from "react";
export default function App() {
    let[enquiryList,setenquiryList]=useState([]);
     const[formData,setformData]=useState({
      name:"",
      email:"",
      phone:"",
      message:""
    })
    const handleSubmit=(e)=>{
    e.preventDefault();
    axios.post("http://localhost:8000/website/enquiry/insert",formData).then((res)=>{console.log("data submitted")
      toast.success("Enquiry Submitted Successfully")
      fetchData();
      setformData({
        name:"",
        email:"",
        phone:"",
        message:""
      })
     }).catch((err)=>{console.log(err)});
      
     
    }
    let getValue=(e)=>{
      let olddata={...formData};  
      let inputname=e.target.name;
      let inputvalue=e.target.value;
      olddata[inputname]=inputvalue;
      setformData(olddata);
    }
     let fetchData=()=>{
      
     axios.get("http://localhost:8000/website/enquiry/view").then((res)=>{
        return res.data;
     }).then((finalData)=>{
        setenquiryList(finalData.enquiry)
     }).catch((err)=>{console.log(err)});
     }

     useEffect(()=>{
      fetchData();
     },[])
   
  return (
    <>
    <ToastContainer/>
      <h1 className="text-3xl font-bold text-center">User Enquiry</h1>
      <div className="grid grid-cols-[30%_auto] gap-4">
        <div className="bg-gray-400 p-4 m-7 font-medium">
          <h2 className="text-[20px] text-center font-bold">User Form</h2>
          <form action="" onSubmit={handleSubmit}>
            <div className="py-3">
              <Label htmlFor="name" value="name" className="font-medium">
                Your Name
              </Label>
              <TextInput
                id="name"
                name="name"
                type="text"
                placeholder="Enter Your name..."
                required
                value={formData.name}
                onChange={getValue}
              />
            </div>
            <div className="py-3">
              <Label htmlFor="email" value="email" className="font-medium ">
                Your Email
              </Label>
              <TextInput
                id="email"
                name="email"
                type="email"
                placeholder="Enter Your email..."
                required
                value={formData.email}
                onChange={getValue}
              />
            </div>
            <div className="py-3">
              <Label htmlFor="phone" value="phone" className="font-medium ">
                Your Phone
              </Label>
              <TextInput
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter Your phone..."
                required
                value={formData.phone}
                onChange={getValue}
              />
            </div>
            <div className="py-3">
              <Label htmlFor="message" value="message" className="font-medium">
                Your Message
              </Label>
              <Textarea
                id="comment"
                name="message"
                placeholder="Leave a comment..."
                required
                rows={4}
                value={formData.message} 
                onChange={getValue}
              />
            </div>
            <div className="py-3">
              <Button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded cursor-pointer font-light w-[100%]"
              >
                Save
              </Button>
            </div>
          </form>
        </div>

        <div className="py-7">
         <EnquiryTable data={enquiryList} fetchData={fetchData}/>
        </div>
      </div>
    </>
  );
}
