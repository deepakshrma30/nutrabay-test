import React from "react";

type props = {
  children: React.ReactNode;
};

const Conatiner = ({ children }: props) => {
  return <div className="conatiner min-h-screen w-full">{children}</div>;
};

export default Conatiner;
