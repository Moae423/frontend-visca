import TableTeacher from "@/components/Dashboard/dataTableTeacher";
import React from "react";

const page = () => {
  return (
    <div className="container mx-auto flex items-center justify-center min-h-screen">
      <div className="w-full h-[40rem] bg-white rounded-4xl">
        <div className="flex flex-col items-center justify-center px-8 py-6 ">
          <h1 className="text-black text-3xl font-semibold">Data Teacher</h1>
          <TableTeacher />
        </div>
      </div>
    </div>
  );
};

export default page;
