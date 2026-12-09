import "server-only";

import type { Student } from "@/types/student";

export const students: Student[] = [
    {
         id: "1",
    name: "Priya",
    email: "priya@gmail.com",
    age: 22,
    course: "B.Tech"
    },
     {
    id: "2",
    name: "Rahul",
    email: "rahul@gmail.com",
    age: 23,
    course: "MCA"
  }
];


export function getStudents() : Student[] {
    return [...students];
}

export function getStudentById(id:string):Student | undefined {
    return students.find((student)=>student.id === id);
}

export function addStudentStore(student : Student) : void{
    students.push(student);
}

export function updateStudentInStore(updatedStudent : Student) : void{
    const index = students.findIndex((student) => student.id === updatedStudent.id);
    if (index !== -1) {
        students[index] = updatedStudent;
    }
}

export function deleteStudentFromStore(id : string) : void{
    const index = students.findIndex((student) => student.id === id);
    if (index !== -1) {
        students.splice(index, 1);
    }
};
