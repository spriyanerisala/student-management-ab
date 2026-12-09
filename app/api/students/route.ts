import { NextRequest,NextResponse } from "next/server";
import { fetchAllStudents,createStudent } from "@/lib/studentService";


export async function GET(){
    try{
        const students = fetchAllStudents();
        return NextResponse.json({
            success:true,
            count : students.length,
            students
        });

    }catch(err){
        console.log(err);
            return NextResponse.json(
      { success: false, message: "Unable to fetch students" },
      { status: 500 }
    );

    }
}


export async function POST(request : NextRequest){
    try{
    const body = await request.json();
    const {name,email,age,course} = body;
    const student = createStudent({
        name,
        email,
        age,
        course
    });

    return NextResponse.json({
        success:true,
        message : "Student created successfully",
        student
    },{status:201});
    }catch(error){
        console.log(error);
          return NextResponse.json(
      {
        success: false,
        message: error instanceof Error
          ? error.message
          : "Something went wrong"
      },
      { status: 400 }
    );
    }
}