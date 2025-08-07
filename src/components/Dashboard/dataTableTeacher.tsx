"use client";
import React, { useState } from "react";

const DataTableTeacher = () => {
  // Sample data - in real app, this would come from props or API
  const [teachers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      birthPlace: "Jakarta",
      birthDate: "1990-01-01",
      gender: "Laki-laki",
      address: "Jl. Merdeka No. 1",
      phone: "08123456789",
      joinDate: "2023-01-01",
      status: "Kontrak",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      birthPlace: "Bandung",
      birthDate: "1988-05-15",
      gender: "Perempuan",
      address: "Jl. Asia Afrika No. 25",
      phone: "08567891234",
      joinDate: "2022-08-15",
      status: "Kontrak",
    },
    {
      id: 3,
      name: "Ahmad Rizki",
      email: "ahmad.rizki@example.com",
      birthPlace: "Surabaya",
      birthDate: "1992-12-10",
      gender: "Laki-laki",
      address: "Jl. Pemuda No. 12",
      phone: "08765432109",
      joinDate: "2023-03-20",
      status: "PNS",
    },
  ]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    const statusClasses =
      status === "Kontrak"
        ? "bg-green-100 text-green-800"
        : "bg-red-100 text-red-800";

    return `${baseClasses} ${statusClasses}`;
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block my-3">
        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Nama
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Tempat Lahir
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Tanggal Lahir
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Gender
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Alamat
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  No HP
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Tanggal Join
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teachers.map((teacher, index) => (
                <tr
                  key={teacher.id}
                  className={`hover:bg-gray-50 transition-colors duration-200 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-25"
                  }`}
                >
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {teacher.name}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                    {teacher.email}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                    {teacher.birthPlace}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                    {formatDate(teacher.birthDate)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                    {teacher.gender}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600 max-w-xs truncate">
                    {teacher.address}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                    {teacher.phone}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                    {formatDate(teacher.joinDate)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm">
                    <span className={getStatusBadge(teacher.status)}>
                      {teacher.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-4"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold text-gray-900">
                {teacher.name}
              </h3>
              <span className={getStatusBadge(teacher.status)}>
                {teacher.status}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Email:</span>
                <span className="text-gray-900">{teacher.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tempat Lahir:</span>
                <span className="text-gray-900">{teacher.birthPlace}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tanggal Lahir:</span>
                <span className="text-gray-900">
                  {formatDate(teacher.birthDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Gender:</span>
                <span className="text-gray-900">{teacher.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">No HP:</span>
                <span className="text-gray-900">{teacher.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tanggal Join:</span>
                <span className="text-gray-900">
                  {formatDate(teacher.joinDate)}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-200">
                <span className="text-gray-500 text-xs">Alamat:</span>
                <p className="text-gray-900 mt-1">{teacher.address}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {teachers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">Tidak ada data guru</div>
          <div className="text-gray-500 text-sm">
            Data akan muncul di sini ketika tersedia
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTableTeacher;
