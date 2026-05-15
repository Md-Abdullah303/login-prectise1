import { auth } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import DeleteButton from "./DeleteButton";

const Navber = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const userData = session?.user;

  return (
    <div className="bg-slate-100 text-black">
      <div className="flex items-center gap-10 w-[70%] mx-auto py-5">
        <div className="text-2xl font-bold">
          <h1>LOGO</h1>
        </div>
        <ul className="flex items-center gap-3">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/profile"}>Profile</Link>
          </li>
          <li>
            <Link href={"/login"}>Login</Link>
          </li>
          <li>
            <Link href={"/register"}>Register</Link>
          </li>
          {userData && (
            <div className="flex items-center gap-2">
              <Image
                src={userData?.image}
                alt="user logo"
                width={4000}
                height={2000}
                className="w-10 h-10 rounded-full object-center object-cover"
              />
              <DeleteButton />
            </div>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navber;
