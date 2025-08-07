import ApiClient from "@/lib/api";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setEmail(e.target.value);
  };
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setPassword(e.target.value);
  };
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle Login Logic
    try {
      /* const res = */ await ApiClient.post("/auth/login", {
        email,
        password,
      });
      // if (res.status === 200) {
      //   // Handle successful login, e.g., redirect or show a success message
      //   console.log("Login successful", res.data);
      // }
      alert("Login successful!");
      router.push("/dashboard-teacher");
    } catch (error) {
      console.error("Login failed", error);
      alert("Login failed. Please check your credentials and try again.");
    }
  };
  return {
    email,
    handleEmailChange,
    password,
    handlePasswordChange,
    handleLogin,
  };
};

export default useLogin;
