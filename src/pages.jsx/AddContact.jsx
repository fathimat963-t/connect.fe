
import React, { useState } from "react";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUsers,
  FaArrowLeft,
} from "react-icons/fa";

import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { Box, Typography } from "@mui/material";

import image from "../assets/image.jpg";

function AddContact() {

  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    address: "",
  });

  const [added, setAdded] = useState(false);
  

  const handleSubmit = async () => {
    try {

      let apiResponse = await axios.post(
        "http://localhost:3000/contacts",
        contact
      );

      if (apiResponse.status == 201) {

        toast.success("Contact added successfully!");
        setAdded(true);

        setContact({
          name: "",
          email: "",
          phone: "",
          category: "",
          address: "",
        });

      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    }
  };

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
          Add New Contact
        </Typography>

        <Typography variant="body1" className="text-white mt-2">
          Create and organize your personal contacts easily.
        </Typography>

      </Box>

   
      <Box className="max-w-4xl bg-purple-300 rounded-2xl border border-purple-100 shadow-[0_8px_30px_rgba(80,40,120,0.06)] overflow-hidden">

     
        <Box className="bg-linear-to-r from-[#351a54] to-[#C04C9B] p-6 text-white">

          <Box className="flex items-center gap-3">

            <Box className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">

              <FaUser className="text-xl" />

            </Box>

            <Box>

              <Typography variant="h6" className="text-xl font-bold">
                Contact Information
              </Typography>

              <Typography variant="body2" className="text-sm text-white">
                Enter the details below
              </Typography>

            </Box>

          </Box>

        </Box>

        <Box>

          <Box className="p-6 md:p-8">

       
            <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">

             
              <Box>

                <Typography component="label" className="block text-sm font-semibold mb-2 text-black">
                  Full Name
                </Typography>

                <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                  <FaUser className="text-black mr-3" />

                  <input
                    type="text"
                    name="name"
                    value={contact.name}
                    onChange={(e) =>
                      setContact({ ...contact, name: e.target.value })
                    }
                    placeholder="Enter full name"
                    className="w-full py-3 bg-transparent outline-none text-sm"
                    required
                  />

                </Box>

              </Box>

          
              <Box>

                <Typography component="label" className="block text-sm font-semibold mb-2 text-black">
                  Email Address
                </Typography>

                <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                  <FaEnvelope className="text-black mr-3" />

                  <input
                    type="email"
                    name="email"
                    value={contact.email}
                    onChange={(e) =>
                      setContact({ ...contact, email: e.target.value })
                    }
                    placeholder="Enter email address"
                    className="w-full py-3 bg-transparent outline-none text-sm"
                    required
                  />

                </Box>

              </Box>

              <Box>

                <Typography component="label" className="block text-sm font-semibold mb-2 text-black">
                  Phone Number
                </Typography>

                <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                  <FaPhone className="text-black mr-3" />

                  <input
                    type="tel"
                    name="phone"
                    value={contact.phone}
                    onChange={(e) =>
                      setContact({ ...contact, phone: e.target.value })
                    }
                    placeholder="Enter phone number"
                    className="w-full py-3 bg-transparent outline-none text-sm"
                    required
                  />

                </Box>

              </Box>

           
              <Box>

                <Typography component="label" className="block text-sm font-semibold mb-2 text-black">
                  Category
                </Typography>

                <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE]">

                  <FaUsers className="text-black mr-3" />

                  <select
                    name="category"
                    value={contact.category}
                    onChange={(e) =>
                      setContact({ ...contact, category: e.target.value })
                    }
                    className="w-full py-3 bg-transparent outline-none text-sm text-gray-700"
                    required
                  >

                    <option value="">Select category</option>
                    <option value="Family">Family</option>
                    <option value="Friends">Friends</option>
                    <option value="Work">Work</option>

                  </select>

                </Box>

              </Box>

              <Box className="md:col-span-2">

                <Typography component="label" className="block text-sm font-semibold mb-2 text-black">
                  Address
                </Typography>

                <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                  <FaMapMarkerAlt className="text-black mr-3" />

                  <input
                    type="text"
                    name="address"
                    value={contact.address}
                    onChange={(e) =>
                      setContact({ ...contact, address: e.target.value })
                    }
                    placeholder="Enter full address"
                    className="w-full py-3 bg-transparent outline-none text-sm"
                    required
                  />

                </Box>

              </Box>

            </Box>

          
            <Box className="flex flex-wrap justify-end gap-3 mt-9 pt-6 border-t border-gray-100">

              <Link
                to="/"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-900 text-gray-900 text-sm font-semibold hover:bg-gray-50 transition"
              >
                <FaArrowLeft />
                Cancel
              </Link>

          

                <button
                  onClick={handleSubmit}
                  type="button"
                  className="px-7 py-3 rounded-xl bg-linear-to-r from-[#793CC0] to-[#C04C9B] text-black text-sm font-semibold shadow-lg shadow-purple-200 hover:opacity-90 transition"
                >
                  Save Contact
                </button>

           

            </Box>

          </Box>

        </Box>

      </Box>

    </Box>
  );
}

export default AddContact;
