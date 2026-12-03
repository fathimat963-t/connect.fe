
import React, { useEffect, useState } from "react";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUsers,
  FaEdit,
  FaArrowLeft,
} from "react-icons/fa";

import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import image from "../assets/image.jpg";

import { Box, Typography } from "@mui/material";

function EditContact() {
  const { id } = useParams();

  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    address: "",
  });

  const [updated, setUpdated] = useState(false);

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
  }, []);

  const handleSubmit = async () => {
    try {
      if (
        contact.name == "" ||
        contact.email == "" ||
        contact.phone == "" ||
        contact.category == "" ||
        contact.address == ""
      ) {
        toast.error("Please fill all the fields!");
      } else {
        let apiResponse = await axios.put(
          `http://localhost:3000/contacts/${id}`,
          contact
        );

        if (apiResponse.status == 200) {
          toast.success("Contact updated successfully!");
          setUpdated(true);
        } else {
          toast.error("Failed to update contact!");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update contact!");
    }
  };

  return (
    <Box
      className="min-h-screen text-[#6a2ce4] p-4 md:p-7 bg-cover bg-center bg-no-repeat"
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
          Edit Contact
        </Typography>

        <Typography variant="body1" className="text-white mt-2">
          Update and manage your contact information.
        </Typography>

      </Box>

      <Box className="max-w-4xl bg-purple-300 rounded-2xl border border-purple-100 shadow-[0_8px_30px_rgba(80,40,120,0.06)] overflow-hidden">

        <Box className="bg-linear-to-r from-[#351a54] to-[#C04C9B] p-6 text-white">

          <Box className="flex items-center gap-3">

            <Box>
              <FaEdit className="text-xl" />
            </Box>

            <Box>

              <Typography variant="h6" className="text-xl font-bold">
                Edit Information
              </Typography>

              <Typography variant="body2" className="text-sm text-white/80">
                Modify the contact details below
              </Typography>

            </Box>

          </Box>

        </Box>

        <Box className="p-6 md:p-8">

          <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <Box>
              <label className="block text-sm font-semibold mb-2 text-black">
                Full Name
              </label>

              <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                <FaUser className="text-black mr-3" />

                <input
                  type="text"
                  name="name"
                  value={contact.name}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      name: e.target.value,
                    })
                  }
                  className="w-full py-3 bg-transparent outline-none text-sm text-black"
                />

              </Box>
            </Box>

            <Box>
              <label className="block text-sm font-semibold mb-2 text-black">
                Email Address
              </label>

              <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                <FaEnvelope className="text-black mr-3" />

                <input
                  type="email"
                  name="email"
                  value={contact.email}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      email: e.target.value,
                    })
                  }
                  className="w-full py-3 bg-transparent outline-none text-sm text-black"
                />

              </Box>
            </Box>

            <Box>
              <label className="block text-sm font-semibold mb-2 text-black">
                Phone Number
              </label>

              <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                <FaPhone className="text-black mr-3" />

                <input
                  type="tel"
                  name="phone"
                  value={contact.phone}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      phone: e.target.value,
                    })
                  }
                  className="w-full py-3 bg-transparent outline-none text-sm text-black"
                />

              </Box>
            </Box>

            <Box>
              <label className="block text-sm font-semibold mb-2 text-black">
                Category
              </label>

              <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE]">

                <FaUsers className="text-black mr-3" />

                <select
                  name="category"
                  value={contact.category}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      category: e.target.value,
                    })
                  }
                  className="w-full py-3 bg-transparent outline-none text-sm text-black"
                >
                  <option value="">Select Category</option>
                  <option value="Family">Family</option>
                  <option value="Friends">Friends</option>
                  <option value="Work">Work</option>
                </select>

              </Box>
            </Box>

            <Box className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-black">
                Address
              </label>

              <Box className="flex items-center border border-gray-200 rounded-xl px-4 bg-[#FCFAFE] focus-within:border-purple-400">

                <FaMapMarkerAlt className="text-black mr-3" />

                <input
                  type="text"
                  name="address"
                  value={contact.address}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      address: e.target.value,
                    })
                  }
                  className="w-full py-3 bg-transparent outline-none text-sm text-black"
                />

              </Box>
            </Box>

          </Box>

          <Box className="flex flex-wrap justify-end gap-3 mt-9 pt-6 border-t border-gray-100">

       

            <Link
              to="/contact-list"
              className="flex items-center gap-2 px-7 py-3 rounded-xl bg-linear-to-r from-[#793CC0] to-[#C04C9B] text-black text-sm font-semibold shadow-lg shadow-purple-200"
            >
              <FaEdit />
              Go to Contact List
            </Link>

            <button
              type="button"
              onClick={handleSubmit}
              className="flex items-center gap-2 px-7 py-3 rounded-xl bg-linear-to-r from-[#793CC0] to-[#C04C9B] text-black text-sm font-semibold shadow-lg shadow-purple-200 hover:opacity-90 transition"
            >
              <FaEdit />
              Update Contact
            </button>

          </Box>

        </Box>

      </Box>

    </Box>
  );
}

export default EditContact;
