import Link from "next/link";
import React from "react";

const Navber = () => {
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
        </ul>
      </div>
    </div>
  );
};

export default Navber;
