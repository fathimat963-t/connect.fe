import React from "react";
import {
  FaHome,
  FaUserPlus,
  FaAddressBook,
  FaEdit,
  FaEye,
  FaUsers,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import image from "../assets/image.jpg";
import profileImage from "../assets/image3.jpeg";


function Sidebar() {
  return (
    <Box
      component="aside"
      className="w-64 min-h-screen p-5 flex flex-col relative bg-cover "
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Box className="absolute inset-0 bg-[#171326]"></Box>

      <Box className="relative flex flex-col flex-1">

      
        <Box className="flex items-center gap-3 mb-8 p-3 rounded-2xl bg-[#c334eb]">

          <img
            src={profileImage}
            alt="Fathima"
            className="w-14 h-14 rounded-full object-cover border-2 border-purple-400"
          />

          <Box>
            <Typography className="text-xs text-gray-300">
              Welcome Back!
            </Typography>

            <Typography className="text-lg font-bold text-white">
              Fathima 
            </Typography>
          </Box>

        </Box>

        <Box>
          <Typography className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-6">
            Main Menu
          </Typography>

          <Box className="space-y-2">

            <Link to="/" className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/20 hover:text-white transition-all duration-300">
              <FaHome className="text-lg" />
              <Typography className="font-medium text-sm">
                Dashboard
              </Typography>
            </Link>

            <Link to="/add-contact" className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/20 hover:text-white transition-all duration-300">
              <FaUserPlus className="text-lg" />
              <Typography className="font-medium text-sm">
                Add Contact
              </Typography>
            </Link>

            <Link to="/contact-list" className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/20 hover:text-white transition-all duration-300">
              <FaAddressBook className="text-lg" />
              <Typography className="font-medium text-sm">
                Contact List
              </Typography>
            </Link>

            <Link to="/edit-contact/1" className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/20 hover:text-white transition-all duration-300">
              <FaEdit className="text-lg" />
              <Typography className="font-medium text-sm">
                Edit Contact
              </Typography>
            </Link>

            <Link to="/view-contact/1" className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/20 hover:text-white transition-all duration-300">
              <FaEye className="text-lg" />
              <Typography className="font-medium text-sm">
                View Contact
              </Typography>
            </Link>

          </Box>
        </Box>

       
        <Box className="mt-auto border-t border-white/20 pt-6">
          <Box className="flex items-center gap-3 p-3 rounded-xl bg-white/10">

            <Box className="w-10 h-10 rounded-xl bg-linear-to-br from-[#793CC0] to-[#C04C9B] flex items-center justify-center">
              <FaUsers className="text-white text-lg" />
            </Box>

            <Box>
              <Typography className="text-sm text-white font-semibold">
                ContactHub
              </Typography>

              <Typography className="text-xs text-gray-300">
                Personal CRM
              </Typography>
            </Box>

          </Box>
        </Box>

      </Box>
    </Box>
  );
}

export default Sidebar;