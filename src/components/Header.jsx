import React, { useState } from "react";


function Header() {
  const [openCampus, setOpenCampus] = useState(false);
  return (
    <header className="bg-black text-white flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 w-full relative z-40"/>
  );
}

export default Header;
