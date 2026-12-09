"use server";

import { revalidatePath } from "next/cache";
import { fetchAllStudents,fetchStudentById,createStudent,editStudent,removeStudent } from "@/lib/studentService";

export async function getStudentsAction(){
    return fetchAllStudents();
}

export async function getStudentAction(id : string){
    return fetchStudentById(id);
}

export async function addStudentAction(data : {name:string,email:string,age:number,course:string}){
    const student = createStudent(data);
    revalidatePath('/');
    return {success:true,student};
}

export async function updateStudentAction(id:string,data:{name:string,email:string,age:number,course:string}){
    const student = editStudent(id,data);
    revalidatePath('/');
    return {success:true,student};
}

export async function deleteStudentAction(id:string){
    const res = removeStudent(id);
    revalidatePath('/');
    return {success:true,...res};
}