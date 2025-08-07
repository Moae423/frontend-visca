"use client";
import React from "react";
import Button from "../Button";
import { SubmitHandler, useForm } from "react-hook-form";
import ApiClient from "@/lib/api";

type FormData = {
  nama: string;
  email: string;
  password: string;
  tmptLahir: string;
  tglLahir: string;
  alamat: string;
  tglJoin: string;
  noHp: string;
  gender: string;
  status: string;
};
const FormInput: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const onSubmit: SubmitHandler<FormData> = async (data) => {
    console.log(data);
    try {
      const res = await ApiClient.post("/api/register", data);
      alert("Registration successful!");
      console.log(res.data);
    } catch (error) {
      console.error("Registration failed", error);
      alert("Registration failed. Please try again.");
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-4xl mx-auto mt-10 backdrop-blur-sm p-8 rounded-2xl border-5 border-[#a08f77] text-[#f5e8d3]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Nama */}
        <div className="flex flex-col">
          <label htmlFor="nama" className="font-bold text-lg mb-1">
            Nama
          </label>
          <input
            {...register("nama", { required: true })}
            type="text"
            id="nama"
            placeholder="Nama"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
          {errors.nama && (
            <span className="text-red-500 text-sm">Nama is required</span>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label htmlFor="email" className="font-bold text-lg mb-1">
            Email
          </label>
          <input
            {...register("email", { required: true })}
            type="email"
            id="email"
            placeholder="Email"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label htmlFor="password" className="font-bold text-lg mb-1">
            Password
          </label>
          <input
            {...register("password", { required: true })}
            type="password"
            id="password"
            placeholder="Password"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
        </div>

        {/* Tempat Lahir */}
        <div className="flex flex-col">
          <label htmlFor="tmptLahir" className="font-bold text-lg mb-1">
            Tempat Lahir
          </label>
          <input
            {...register("tmptLahir", { required: true })}
            type="text"
            id="tmptLahir"
            placeholder="Tempat Lahir"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
        </div>

        {/* Tanggal Lahir */}
        <div className="flex flex-col">
          <label htmlFor="tglLahir" className="font-bold text-lg mb-1">
            Tanggal Lahir
          </label>
          <input
            {...register("tglLahir", { required: true })}
            type="date"
            id="tglLahir"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
        </div>

        {/* Gender */}
        <div className="flex flex-col">
          <label htmlFor="gender" className="font-bold text-lg mb-1">
            Gender
          </label>
          <select
            id="gender"
            {...register("gender", { required: true })}
            className="bg-[#081b26] text-white p-3 rounded-md"
          >
            <option value="">What is your gender</option>
            <option value="laki-laki">Laki-laki</option>
            <option value="perempuan">Perempuan</option>
          </select>
        </div>

        {/* Alamat */}
        <div className="flex flex-col">
          <label htmlFor="alamat" className="font-bold text-lg mb-1">
            Alamat
          </label>
          <input
            {...register("alamat", { required: true })}
            type="text"
            id="alamat"
            placeholder="Where do you live"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
        </div>

        {/* Tanggal Join */}
        <div className="flex flex-col">
          <label htmlFor="tglJoin" className="font-bold text-lg mb-1">
            Tanggal Join
          </label>
          <input
            {...register("tglJoin", { required: true })}
            type="date"
            id="tglJoin"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
        </div>

        {/* No HP */}
        <div className="flex flex-col">
          <label htmlFor="nohp" className="font-bold text-lg mb-1">
            Nohp
          </label>
          <input
            {...register("noHp", { required: true })}
            type="text"
            id="nohp"
            placeholder="What is your nohp"
            className="bg-[#081b26] text-white p-3 rounded-md"
          />
        </div>

        {/* Status */}
        <div className="flex flex-col">
          <label htmlFor="status" className="font-bold text-lg mb-1">
            Status
          </label>
          <select
            {...register("status", { required: true })}
            id="status"
            className="bg-[#081b26] text-white p-3 rounded-md"
          >
            <option value="">What is your status</option>
            <option value="pns">PNS</option>
            <option value="kontrak">Kontrak</option>
          </select>
        </div>
        <Button type="submit" className="w-full grid col-span-2 mt-4">
          Register
        </Button>
      </div>
    </form>
  );
};

export default FormInput;
