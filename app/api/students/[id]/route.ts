import { NextRequest,NextResponse } from "next/server";
import { fetchStudentById,editStudent,removeStudent } from "@/lib/studentService";

type Context = {
    params : Promise<{id:string}>;
}

export async function GET(request : NextRequest,{params}:Context){
    try{
   
        const {id} = await params;
        const student = fetchStudentById(id);
        if(!student){
            return NextResponse.json(
        { success: false, message: "Student not found" },
        { status: 404 }
      );

        }

         return NextResponse.json({
      success: true,
      student
    });


    }catch(error){
        console.log(error);
         return NextResponse.json(
      { success: false, message: "Unable to fetch student" },
      { status: 500 }
    );
    }
}


export async function PUT(request : NextRequest,{params}:Context) {
    try{
    const {id} = await params;
    const body = await request.json();
    const {name,email,age,course} = body;
    const student = editStudent(id,{name,email,age,course});
    return NextResponse.json({
        success:true,
        message : "Student updated Successfully",
        student
    });
    }catch(error){
        console.log(error);
        const message = error instanceof Error
      ? error.message
      : "Update failed";

    const status = message === "Student not found" ? 404 : 400;

    return NextResponse.json(
      { success: false, message },
      { status }
    );
    }
}

export async function DELETE(
  request: NextRequest,
  { params }: Context
) {
  try {

    const { id } = await params;

    const result = removeStudent(id);

    return NextResponse.json({
      success: true,
      ...result
    });

  } catch (error) {

    const message = error instanceof Error
      ? error.message
      : "Delete failed";

    const status = message === "Student not found" ? 404 : 400;

    return NextResponse.json(
      { success: false, message },
      { status }
    );
  }
}