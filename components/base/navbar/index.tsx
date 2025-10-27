import ProfileDropDown from "@/components/base/navbar/ProfileDropDown";
import React from "react";

const Navbar = () => {
  return (
    <nav className="flex h-14 flex-1 items-center justify-between border-b p-2">
      <h1 className="text-lg font-semibold">My Application</h1>
      <ProfileDropDown />
    </nav>
  );
};

export default Navbar;
