
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  FaUsers,
  FaUserFriends,
  FaBriefcase,
  FaAddressBook,
  FaUserPlus,
  FaChartLine,
  FaArrowRight,
} from "react-icons/fa";
import {Link} from "@mui/material";

import image from "../assets/image.jpg";

import { Box, Typography } from "@mui/material";

function Home() {
  const [contacts, setContacts] = useState([]);

  const navigate = useNavigate();

  const getContacts = async () => {
    try {
      let apiResponse = await axios("http://localhost:3000/contacts");

      if (apiResponse.status == 200) {
        setContacts(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getContacts();
  }, []);

  const familyCount = contacts.filter(
    (item) => item.category?.toLowerCase() === "family"
  ).length;

  const friendsCount = contacts.filter(
    (item) => item.category?.toLowerCase() === "friends"
  ).length;

  const workCount = contacts.filter(
    (item) => item.category?.toLowerCase() === "work"
  ).length;

  const total = contacts.length;

  const familyPercentage = total ? (familyCount / total) * 100 : 0;
  const friendsPercentage = total ? (friendsCount / total) * 100 : 0;
  const workPercentage = total ? (workCount / total) * 100 : 0;

  return (
    <Box
      className="min-h-screen text-[#251D35] p-4 md:p-7 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      <Box className="mb-7">

        <Typography variant="body2" className="text-sm text-white font-semibold mb-2">
          OVERVIEW
        </Typography>

        <Typography variant="h4" className="text-3xl font-bold text-white">
          Dashboard
        </Typography>

        <Typography variant="body1" className="text-white mt-2">
          Manage and organize your contacts easily.
        </Typography>

      </Box>

      <Box className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#351a54] to-[#C04C9B] p-7 md:p-9 mb-8 text-white">

        <Box className="relative z-10">

          <Typography variant="body2" className="text-white text-sm font-medium mb-2">
            WELCOME TO CONTACTHUB
          </Typography>

          <Typography variant="h4" className="text-2xl md:text-3xl font-bold mb-3">
            Welcome Back!
          </Typography>

          <Typography variant="body1" className="text-white text-sm max-w-lg leading-6">
            Keep your personal and professional connections
            organized in one simple place.
          </Typography>

          <button
            onClick={() => navigate("/add-contact")}
            className="mt-6 flex items-center gap-2 bg-white text-black px-5 py-3 rounded-xl text-sm font-semibold hover:bg-purple-50 transition"
          >
            <FaUserPlus />
            Add New Contact
            <FaArrowRight />
          </button>

        </Box>

        <Box className="absolute -right-10 -top-16 w-64 h-64 rounded-full bg-white/10"></Box>

        <Box className="absolute right-24 -bottom-24 w-52 h-52 rounded-full bg-white/10"></Box>

        <FaAddressBook className="absolute right-12 top-10 text-white text-8xl hidden md:block" />

      </Box>

      <Box className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        <Box className="bg-[#351a54] p-5 rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition">

          <Box className="flex justify-between items-center">

            <Box>

              <Typography variant="body2" className="text-sm text-white">
                Total Contacts
              </Typography>

              <Typography variant="h4" className="text-3xl font-bold mt-3 text-white">
                {total}
              </Typography>

            </Box>

            <Box className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
              <FaUsers className="text-[#6d19cc] text-xl" />
            </Box>

          </Box>

          <Typography variant="body2" className="text-xs text-white mt-4">
            <FaChartLine className="inline mr-2" />
            All saved contacts
          </Typography>

        </Box>

        <Box className="bg-[#351a54] p-5 rounded-2xl border border-pink-100 shadow-sm hover:shadow-md transition">

          <Box className="flex justify-between items-center">

            <Box>

              <Typography variant="body2" className="text-sm text-white">
                Family
              </Typography>

              <Typography variant="h4" className="text-3xl font-bold mt-3 text-white">
                {familyCount}
              </Typography>

            </Box>

            <Box className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center">
              <FaUsers className="text-[#a9187b] text-xl" />
            </Box>

          </Box>

          <Typography variant="body2" className="text-xs text-white mt-4">
            Family members
          </Typography>

        </Box>

        <Box className="bg-[#351a54] p-5 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition">

          <Box className="flex justify-between items-center">

            <Box>

              <Typography variant="body2" className="text-sm text-white">
                Friends
              </Typography>

              <Typography variant="h4" className="text-3xl font-bold mt-3 text-white">
                {friendsCount}
              </Typography>

            </Box>

            <Box className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <FaUserFriends className="text-blue-900 text-xl" />
            </Box>

          </Box>

          <Typography variant="body2" className="text-xs text-white mt-4">
            Friends and connections
          </Typography>

        </Box>

        <Box className="bg-[#351a54] p-5 rounded-2xl border border-orange-100 shadow-sm hover:shadow-md transition">

          <Box className="flex justify-between items-center">

            <Box>

              <Typography variant="body2" className="text-sm text-white">
                Work
              </Typography>

              <Typography variant="h4" className="text-3xl font-bold mt-3 text-white">
                {workCount}
              </Typography>

            </Box>

            <Box className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
              <FaBriefcase className="text-orange-900 text-xl" />
            </Box>

          </Box>

          <Typography variant="body2" className="text-xs text-white mt-4">
            Professional contacts
          </Typography>

        </Box>

      </Box>

      <Box className="bg-purple-300 rounded-2xl border border-purple-100 p-6 md:p-8 shadow-sm">

        <Box className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">

          <Box>

            <Typography variant="h6" className="text-xl font-bold">
              Category Overview
            </Typography>

            <Typography variant="body2" className="text-sm text-gray-900 mt-1">
              Your contacts by category
            </Typography>

          </Box>

          <Box className="flex items-center gap-2 text-[#793CC0] text-sm font-semibold">
            <FaChartLine />
            Contact Statistics
          </Box>

        </Box>

        <Box className="space-y-7">

          <Box>

            <Box className="flex justify-between items-center mb-3">

              <Box className="flex items-center gap-3">

                <Box className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FaUsers className="text-[#793CC0]" />
                </Box>

                <Box>

                  <Typography variant="body2" className="font-semibold text-sm">
                    Family
                  </Typography>

                  <Typography variant="caption" className="text-xs text-gray-900">
                    Family members
                  </Typography>

                </Box>

              </Box>

              <Box className="text-right">

                <Typography variant="body2" className="font-bold text-[#793CC0]">
                  {familyCount}
                </Typography>

                <Typography variant="caption" className="text-xs text-gray-900">
                  {familyPercentage.toFixed(1)}%
                </Typography>

              </Box>

            </Box>

            <Box className="w-full h-3 bg-purple-100 rounded-full overflow-hidden">

              <Box
                className="h-full bg-[#793CC0] rounded-full"
                style={{ width: `${familyPercentage}%` }}
              ></Box>

            </Box>

          </Box>

          <Box>

            <Box className="flex justify-between items-center mb-3">

              <Box className="flex items-center gap-3">

                <Box className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                  <FaUserFriends className="text-[#C04C9B]" />
                </Box>

                <Box>

                  <Typography variant="body2" className="font-semibold text-sm">
                    Friends
                  </Typography>

                  <Typography variant="caption" className="text-xs text-gray-900">
                    Friends and connections
                  </Typography>

                </Box>

              </Box>

              <Box className="text-right">

                <Typography variant="body2" className="font-bold text-[#C04C9B]">
                  {friendsCount}
                </Typography>

                <Typography variant="caption" className="text-xs text-gray-900">
                  {friendsPercentage.toFixed(1)}%
                </Typography>

              </Box>

            </Box>

            <Box className="w-full h-3 bg-pink-100 rounded-full overflow-hidden">

              <Box
                className="h-full bg-[#C04C9B] rounded-full"
                style={{ width: `${friendsPercentage}%` }}
              ></Box>

            </Box>

          </Box>

          <Box>

            <Box className="flex justify-between items-center mb-3">

              <Box className="flex items-center gap-3">

                <Box className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <FaBriefcase className="text-blue-600" />
                </Box>

                <Box>

                  <Typography variant="body2" className="font-semibold text-sm">
                    Work
                  </Typography>

                  <Typography variant="caption" className="text-xs text-gray-900">
                    Professional contacts
                  </Typography>

                </Box>

              </Box>

              <Box className="text-right">

                <Typography variant="body2" className="font-bold text-blue-900">
                  {workCount}
                </Typography>

                <Typography variant="caption" className="text-xs text-gray-900">
                  {workPercentage.toFixed(1)}%
                </Typography>

              </Box>

            </Box>

            <Box className="w-full h-3 bg-blue-100 rounded-full overflow-hidden">

              <Box
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${workPercentage}%` }}
              ></Box>

            </Box>

          </Box>

        </Box>

     

      </Box>

      <Box className="text-center mt-8 pb-4">

        <Typography variant="caption" className="text-xs text-gray-400">
          © 2026 ContactHub. Designed with care.
        </Typography>

      </Box>

    </Box>
  );
}

export default Home;
