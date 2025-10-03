import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { ToastContainer, toast } from 'react-toastify';
import { Button, Checkbox, Label, TextInput, Textarea } from "flowbite-react";
export default function EnquiryTable({data,fetchData}) {
  let deleteRow=(id)=>{
    // alert("button clicked")
    axios.delete(`http://localhost:8000/website/enquiry/delete/${id}`).then((res)=>{
      toast.success("Enquiry Deleted Successfully")
          fetchData();
    });

  }
  console.log(data);
    return(
        <>
         <Table>
            <TableHead>
              <TableRow>
                <TableHeadCell>Name</TableHeadCell>
                <TableHeadCell>Email</TableHeadCell>
                <TableHeadCell>Phone</TableHeadCell>
                <TableHeadCell>Message</TableHeadCell>
                <TableHeadCell>Edit</TableHeadCell>
                <TableHeadCell>Delete</TableHeadCell>
              </TableRow>
            </TableHead>
            <TableBody className="divide-y">
              {
                data.length>=1?
                data.map((item,index)=>{
                  return(
                    
                    <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                      
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.email}</TableCell>
                      <TableCell>{item.phone}</TableCell>
                      <TableCell>{item.message}</TableCell>
                      <TableCell>
                        <button className="cursor-pointer" onClick={() => editRow(item._id)}>Edit</button>
                      </TableCell>
                      <TableCell>
                        <button className="cursor-pointer" onClick={() => deleteRow(item._id)}>Delete</button>
                      </TableCell>
                      </TableRow>
              
                  )
                }):
                <TableRow >
                  <TableCell>No Data Found</TableCell>
                </TableRow>
              }
            </TableBody>
          </Table>
        </>
    )
}