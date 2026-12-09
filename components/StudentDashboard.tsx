
"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import type { Student } from "@/types/student";

import {
  addStudentAction,
  updateStudentAction,
  deleteStudentAction,
} from "@/app/actions/studentActions";

type Props = {
  initialStudents: Student[];
};

export default function StudentDashboard({
  initialStudents,
}: Props) {
  const [students, setStudents] = useState(initialStudents);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const [isPending, startTransition] = useTransition();


  function resetForm() {
    setName("");
    setEmail("");
    setCourse("");
    setAge("");
    setEditingId(null);
  }

  // ADD / UPDATE STUDENT
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = {
      name,
      email,
      age: Number(age),
      course,
    };

    startTransition(async () => {
      try {
        if (editingId) {
          const result = await updateStudentAction(editingId, data);

          setStudents((old) =>
            old.map((student) =>
              student.id === editingId ? result.student : student
            )
          );

          toast.success("Student Updated Successfully");
        } else {
          const result = await addStudentAction(data);

          setStudents((old) => [...old, result.student]);

          toast.success("Student Added Successfully");
        }

        resetForm();
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Something went wrong!"
        );
      }
    });
  }


  function handleEdit(student: Student) {
    setEditingId(student.id);
    setName(student.name);
    setEmail(student.email);
    setAge(String(student.age));
    setCourse(student.course);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  
  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    startTransition(async () => {
      try {
        await deleteStudentAction(id);

        setStudents((old) =>
          old.filter((student) => student.id !== id)
        );

        toast.success("Student Deleted Successfully");

        if (editingId === id) {
          resetForm();
        }
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Delete failed"
        );
      }
    });
  }


  const filteredStudents = students.filter((student) => {
    const searchValue = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchValue) ||
      student.email.toLowerCase().includes(searchValue) ||
      student.course.toLowerCase().includes(searchValue)
    );
  });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

       

        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
              Management Dashboard
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Student Management
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage your students, courses and records in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
            <span className="text-sm font-medium text-slate-600">
              System Active
            </span>
          </div>

        </header>


    

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Students
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {students.length}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Registered students
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                👨‍🎓
              </div>

            </div>
          </div>

          <div className="rounded-xl border border-green-100 bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Search Results
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {filteredStudents.length}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Matching records
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl">
                📊
              </div>

            </div>
          </div>

        </section>


       

        <section className="mb-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">

            <h2 className="text-lg font-bold text-slate-900">
              {editingId ? "Update Student Details" : "Add New Student"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {editingId
                ? "Modify the student information below."
                : "Enter the student information to register a new student."}
            </p>

          </div>


          <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">


              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Student Name
                </label>

                <input
                  type="text"
                  placeholder="Enter student name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>



              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="example@gmail.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>


             

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Age
                </label>

                <input
                  type="number"
                  min="1"
                  placeholder="Enter age"
                  required
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>



              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course
                </label>

                <input
                  type="text"
                  placeholder="Enter course"
                  required
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

            </div>



            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">

              <button
                type="submit"
                disabled={isPending}
                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending
                  ? "Please wait..."
                  : editingId
                    ? "Update Student"
                    : "+ Add Student"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={isPending}
                  className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>
        </section>


       

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        

          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Student Records
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View and manage all registered students.
              </p>
            </div>

       

            <div className="relative w-full sm:max-w-xs">

              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                🔍
              </span>

              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

            </div>

          </div>



          <div className="space-y-4 p-4 md:hidden">

            {filteredStudents.map((student) => (

              <div
                key={student.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >

                <div className="mb-4 flex items-start justify-between gap-3">

                  <div className="min-w-0">

                    <h3 className="break-words font-bold text-slate-900">
                      {student.name}
                    </h3>

                    <p className="mt-1 break-all text-sm text-slate-500">
                      {student.email}
                    </p>

                  </div>

                  <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {student.course}
                  </span>

                </div>

                <p className="mb-4 text-sm text-slate-600">
                  Age: <span className="font-semibold">{student.age}</span>
                </p>

                <div className="flex gap-2 border-t border-slate-200 pt-3">

                  <button
                    type="button"
                    onClick={() => handleEdit(student)}
                    disabled={isPending}
                    className="flex-1 rounded-lg bg-green-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(student.id)}
                    disabled={isPending}
                    className="flex-1 rounded-lg bg-red-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

            {filteredStudents.length === 0 && (
              <div className="py-10 text-center">

                <div className="mb-3 text-4xl">📭</div>

                <p className="font-semibold text-slate-700">
                  No Students Found
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Try searching with another name or email.
                </p>

              </div>
            )}

          </div>


          {/* TABLET / LAPTOP VIEW */}

          <div className="hidden overflow-x-auto md:block">

            <table className="w-full min-w-[750px] text-left">

              <thead className="bg-slate-50">

                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Student
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Age
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Course
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredStudents.map((student) => (

                  <tr
                    key={student.id}
                    className="transition hover:bg-slate-50"
                  >

                    <td className="px-6 py-4">

                      <span className="font-semibold text-slate-800">
                        {student.name}
                      </span>

                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {student.email}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {student.age}
                    </td>

                    <td className="px-6 py-4">

                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                        {student.course}
                      </span>

                    </td>

                    <td className="px-6 py-4">

                      <div className="flex gap-2">

                        <button
                          type="button"
                          onClick={() => handleEdit(student)}
                          disabled={isPending}
                          className="rounded-md bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(student.id)}
                          disabled={isPending}
                          className="rounded-md bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

                {filteredStudents.length === 0 && (

                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center"
                    >

                      <div className="mb-3 text-4xl">📭</div>

                      <p className="font-semibold text-slate-700">
                        No Students Found
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Try searching with another name or email.
                      </p>

                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">

            <p className="text-xs text-slate-500">
              Showing {filteredStudents.length} of {students.length} students
            </p>

          </div>

        </section>

      </div>

    </main>
  );
}
