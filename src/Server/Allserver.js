import SERVER_URL from "./server_url";
import commonAPI from "./serverconnection";


export const addemployeeAPI=async(request)=>{
    return await commonAPI("POST",`${SERVER_URL}/addemployee`,request)



}
export const getemployeeAPI=async(employee)=>{
    return await commonAPI("GET",`${SERVER_URL}/getemployee?search=${employee}`,{})



}
export const deleteemployeeAPI=async(id)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/deleteemployee/${id}`,{})



}

export const updateemployeeAPI=async(id,req)=>{
    return await commonAPI("PUT",`${SERVER_URL}/updateemployee/${id}`,req)



}