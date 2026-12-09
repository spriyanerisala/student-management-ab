

import type { Student } from "@/types/student";
import { getStudents,getStudentById,addStudentStore,updateStudentInStore,deleteStudentFromStore } from "@/lib/studentStore";

export function fetchAllStudents() : Student[] {
    return getStudents();
}

export function fetchStudentById(id : string) {
    return getStudentById(id);
}

export function createStudent(data : {name:string,email:string,age:number,course:string}){
    const name = data.name.trim();
    const email =data.email.trim().toLowerCase();
    const course=data.course.trim();

    if(!name || !email || !course){
        throw new Error("All fields are required");
    }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Invalid email");
  }
   
  if(!Number.isInteger(data.age) || data.age <= 0){
    throw new Error("Invalid age");

  }

  const students = fetchAllStudents();
  const emailExists = students.some((student)=>student.email.toLocaleLowerCase() === email);
  if(emailExists){
    throw new Error("Email already exists");
  }
  const newStudent : Student = {
    id : crypto.randomUUID(),
    name,
    email,
    age : data.age,
    course
  };
   addStudentStore(newStudent);
   return newStudent;
}


export function editStudent(id : string,data : {
    name:string,
    email :string,
    age:number,
    course:string;
}){
    const existingStudent = fetchStudentById(id);
    if(!existingStudent){
        throw new Error("Student not found");

    }
    const name=data.name.trim();
    const email =data.email.trim().toLowerCase();
    const course = data.course.trim();
    if (!name || !email || !course) {
    throw new Error("All fields are required");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Invalid email");
  }

  if (!Number.isInteger(data.age) || data.age <= 0) {
    throw new Error("Invalid age");
  }

  const duplicateEmail = fetchAllStudents().some((student)=>student.email.toLowerCase() === email && student.id !== id);
  if(duplicateEmail){
    throw new Error("Email already exists");
  }

  const updatedStudent : Student = {
 id,
 name,
 email,
 age : data.age,
 course
  };
  updateStudentInStore(updatedStudent);
  return updatedStudent;
}


export function removeStudent(id : string){
    const existingStudent = fetchStudentById(id);
    if(!existingStudent){
        throw new Error("Student not found");
    }
    deleteStudentFromStore(id);
    return {message : "Student deleted successfully"};
}