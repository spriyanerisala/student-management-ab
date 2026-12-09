import StudentDashboard from "@/components/StudentDashboard";
import { fetchAllStudents } from "@/lib/studentService";

export default function Home(){
  const students = fetchAllStudents();
  return (
    <main>
      <StudentDashboard initialStudents={students}/>
    </main>
  );
}