import Link from "next/link";
import React from "react";

const Nav = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-amber-400">
      <h1>Nav</h1>
      <div className="flex gap-4 items-center justify-around text-2xl font-bold">
        <Link href="/clientMember">Client Member</Link>
        <Link href="/member">Member</Link>
        <Link href="/createUser">Create User</Link>
      </div>
    </header>
  );
};

export default Nav;
