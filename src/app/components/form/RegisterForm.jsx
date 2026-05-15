"use client";
import { authClient } from "@/lib/auth-client";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "react-toastify";

const RegisterForm = () => {
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());

    // console.log(userData);

    const { data, error } = await authClient.signUp.email({
      name: userData.name, // required
      email: userData.email, // required
      password: userData.password, // required
      image: userData.image,
      callbackURL: "/",
    });

    console.log(data, error);

    if (data) {
      toast.success("Register is seccesfull");
      router.push("/");
      router.refresh("/");
    } else if (error) {
      toast.error(error?.message);
    }
  };

  return (
    <div className="mt-15 space-y-2.5">
      <h1 className="text-center text-4xl font-semibold text-blue-500">
        Register Form
      </h1>
      <Form
        className="flex border mx-auto w-140 shadow-sm  p-5 rounded-lg flex-col gap-4"
        onSubmit={onSubmit}
      >
        {/* name */}
        <TextField className="w-full " name="name" type="text">
          <Label>Name</Label>
          <Input placeholder="Enter your name" />
        </TextField>

        {/* email */}
        <TextField
          isRequired
          name="email"
          type="email"
          validate={(value) => {
            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
              return "Please enter a valid email address";
            }
            return null;
          }}
        >
          <Label>Email</Label>
          <Input placeholder="Enter your email" />
          <FieldError />
        </TextField>

        {/* image uri */}
        <TextField className="w-full " name="image" type="text">
          <Label>Image URI</Label>
          <Input placeholder="Enter your ImageURI" />
        </TextField>

        {/* password */}
        <TextField
          isRequired
          minLength={8}
          name="password"
          type="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }
            if (!/[A-Z]/.test(value)) {
              return "Password must contain at least one uppercase letter";
            }
            if (!/[0-9]/.test(value)) {
              return "Password must contain at least one number";
            }
            return null;
          }}
        >
          <Label>Password</Label>
          <Input placeholder="Enter your password" />
          <Description>
            Must be at least 8 characters with 1 uppercase and 1 number
          </Description>
          <FieldError />
        </TextField>
        <div className="flex gap-2">
          <Button type="submit">Submit</Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default RegisterForm;
