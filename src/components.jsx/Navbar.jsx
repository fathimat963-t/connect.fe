
import React from "react";

import {
  FaBell,

} from "react-icons/fa";

import { Box, Typography } from "@mui/material";
import profileImage from "../assets/image2.jpeg";

function Navbar() {
  return (
    <Box
      component="nav"
      className="h-20 bg-[#171326] border-b border-white px-5 md:px-8 flex items-center justify-between gap-4"
    >

      <Box className="flex items-center gap-3 min-w-fit">

     <Box className="w-14 h-14 rounded-full flex items-center justify-center">

  <img
    src={profileImage}
    alt="Profile"
    className="w-full h-full rounded-full object-cover border-2 border-purple-400"
  />

</Box>

        <Box>

          <Typography variant="h6" className="text-xl font-bold text-white tracking-wide">

            Contact
            <Box component="span" className="text-purple-400">
              Hub
            </Box>

          </Typography>

          <Typography variant="body2" className="text-xs text-gray-400">
            Manage your connections
          </Typography>

        </Box>

      </Box>



      <Box className="flex items-center gap-5">

        <button className="relative text-white hover:text-purple-400 transition">

          <FaBell className="text-xl" />

       

        </button>

      

      </Box>

    </Box>
  );
}

export default Navbar;
