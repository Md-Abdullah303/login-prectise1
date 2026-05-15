import React from "react";
import LoginForm from "../components/form/LoginForm";

const LoginPage = () => {
  return (
    <div className="container mx-auto my-20">
      <div className=" space-y-3 text-center">
        <h1 className="text-4xl font-bold">Welcome Back</h1>
        <p className="text-xl text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto labore
          perferendis natus!
        </p>
      </div>

      {/* login form */}
      <LoginForm />
    </div>
  );
};

export default LoginPage;
