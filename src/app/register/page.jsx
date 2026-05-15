import React from "react";
import RegisterForm from "../components/form/RegisterForm";

const RegisterPage = () => {
  return (
    <div className="container mx-auto my-20">
      <div className=" space-y-3 text-center">
        <h1 className="text-4xl font-bold">Create your account</h1>
        <p className="text-xl text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto labore
          perferendis natus!
        </p>
      </div>

      {/* register form */}
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;
