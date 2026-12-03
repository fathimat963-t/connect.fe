
import React, { useEffect, useState } from "react";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUsers,
  FaEdit,
  FaArrowLeft,
  FaCalendarAlt,
} from "react-icons/fa";

import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import { Box, Typography } from "@mui/material";

import image from "../assets/image.jpg";

function ViewContact() {

  const { id } = useParams();

  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    address: "",
  });

  const getContact = async () => {
    try {

      let apiResponse = await axios(
        `http://localhost:3000/contacts/${id}`
      );

      if (apiResponse.status == 200) {
        setContact(apiResponse.data);
      }

    } catch (error) {
      console.log(error);
      toast.error("Contact not found!");
    }
  };

  useEffect(() => {
    getContact();
  });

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
          CONTACT MANAGEMENT
        </Typography>

        <Typography variant="h4" className="text-3xl font-bold text-white">
          View Contact
        </Typography>

        <Typography variant="body1" className="text-white mt-2">
          View complete information about your contact.
        </Typography>

      </Box>

 
      <Box className="max-w-4xl bg-purple-300 rounded-2xl border border-purple-100 shadow-[0_8px_30px_rgba(80,40,120,0.06)] overflow-hidden">

   
        <Box className="h-36 bg-linear-to-r from-[#351a54] to-[#C04C9B] p-6 text-white relative">

          <Box className="absolute -bottom-12 left-8 w-24 h-24 rounded-2xl bg-white p-1 shadow-lg">

            <Box className="w-full h-full rounded-xl bg-linear-to-br from-purple-100 to-pink-100 flex items-center justify-center">

              <FaUser className="text-4xl text-[#793CC0]" />

            </Box>

          </Box>

        </Box>

        <Box className="pt-16 px-6 md:px-8 pb-8">

          <Box className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

            <Box>

              <Typography variant="h5" className="text-2xl font-bold text-black">
                {contact.name}
              </Typography>

              <Typography variant="body2" className="text-sm text-black mt-1">
                Personal Contact
              </Typography>

            </Box>

        

          </Box>

    
          <Box className="border-b border-gray-100 pb-4 mb-6">

            <Typography variant="h6" className="font-bold text-lg text-black">
              Contact Information
            </Typography>

            <Typography variant="body2" className="text-sm text-black mt-1">
              Personal details and contact information
            </Typography>

          </Box>

       
          <Box className="grid grid-cols-1 md:grid-cols-2 gap-5">

            
            <Box className="flex items-start gap-4 p-4 rounded-xl bg-[#FCFAFE] border border-purple-50">


                <FaEnvelope className="text-[#793CC0]" />

         

              <Box>

                <Typography variant="caption" className="text-xs text-black mb-1">
                  Email Address
                </Typography>

                <Typography variant="body2" className="text-sm font-semibold break-all text-black">
                  {contact.email}
                </Typography>

              </Box>

            </Box>

            <Box className="flex items-start gap-4 p-4 rounded-xl bg-[#FCFAFE] border border-purple-50">

              <Box className="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center">

                <FaPhone className="text-[#C04C9B]" />

              </Box>

              <Box>

                <Typography variant="caption" className="text-xs text-black mb-1">
                  Phone Number
                </Typography>

                <Typography variant="body2" className="text-sm font-semibold text-black">
                  {contact.phone}
                </Typography>

              </Box>

            </Box>

        
            <Box className="flex items-start gap-4 p-4 rounded-xl bg-[#FCFAFE] border border-purple-50">

              <Box className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center">

                <FaUsers className="text-[#793CC0]" />

              </Box>

              <Box>

                <Typography variant="caption" className="text-xs text-black mb-1">
                  Category
                </Typography>

                <Typography variant="body2" className="text-sm font-semibold text-black">
                  {contact.category}
                </Typography>

              </Box>

            </Box>

         
            <Box className="flex items-start gap-4 p-4 rounded-xl bg-[#FCFAFE] border border-purple-50">

              <Box className="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center">

                <FaMapMarkerAlt className="text-[#C04C9B]" />

              </Box>

              <Box>

                <Typography variant="caption" className="text-xs text-black mb-1">
                  Address
                </Typography>

                <Typography variant="body2" className="text-sm font-semibold text-black">
                  {contact.address}
                </Typography>

              </Box>

            </Box>

            <Box className="flex items-start gap-4 p-4 rounded-xl bg-[#FCFAFE] border border-purple-50 md:col-span-2">

              <Box className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center">

                <FaCalendarAlt className="text-[#793CC0]" />

              </Box>

              <Box>

                <Typography variant="caption" className="text-xs text-black mb-1">
                  Contact Status
                </Typography>

                <Typography variant="body2" className="text-sm font-semibold text-black">
                  Saved Contact
                </Typography>

              </Box>

            </Box>

          </Box>

       
          <Box className="flex flex-wrap justify-end gap-3 mt-8 pt-6 border-t border-gray-100">

            <Link
              to="/contact-list"
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 text-black text-sm font-semibold hover:bg-gray-50 transition"
            >
              <FaArrowLeft />
              Back
            </Link>

            <Link
              to={`/edit-contact`}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-[#793CC0] to-[#C04C9B] text-black text-sm font-semibold shadow-lg shadow-purple-200 hover:opacity-90 transition"
            >
              <FaEdit />
              Edit Contact
            </Link>

          </Box>

        </Box>

      </Box>

    </Box>
  );
}

export default ViewContact;