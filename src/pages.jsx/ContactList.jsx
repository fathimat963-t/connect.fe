
import React, { useEffect, useState } from "react";

import {
  FaSearch,
  FaFilter,
  FaEye,
  FaEdit,
  FaTrash,
  FaUserPlus,
  FaPhone,
  FaEnvelope,
  FaUser,
} from "react-icons/fa";

import axios from "axios";
import { Link } from "react-router-dom";
import image from "../assets/image.jpg";
import { toast } from "react-toastify";

import { Box, Typography } from "@mui/material";

function ContactList() {

  const [contacts, setContacts] = useState([]);

  const [filterData, setFilterData] = useState({
    search: "",
    category: "All Categories"
  });

  const getContacts = async () => {
    try {

      let apiResponse = await axios("http://localhost:3000/contacts");

      if (apiResponse.status == 200) {
        setContacts(apiResponse.data);
      }

    } catch (error) {
      console.log(error);
      toast.error("Failed to load contacts!");
    }
  };

  useEffect(() => {
    getContacts();
  }, []);


  const deleteContact = async (id) => {
    try {

      let apiResponse = await axios.delete(
        `http://localhost:3000/contacts/${id}`
      );

      if (apiResponse.status == 200) {
        toast.success("Contact deleted successfully!");
        getContacts();
      }

    } catch (error) {
      console.log(error);
      toast.error("Failed to delete contact");
    }
  };

  const filteredContacts = contacts.filter((item) => {

    if (
      item.name.toLowerCase().includes(filterData.search.toLowerCase()) &&
      (filterData.category == "All Categories" ||
        item.category == filterData.category)
    ) {
      return true;
    }

  });

  let contactData;

  if (filteredContacts.length > 0) {

    contactData = filteredContacts.map((item) => (

      <tr
        key={item.id}
        className="hover:bg-[#FCFAFE] transition"
      >

        <td className="px-6 py-5">

          <Box className="flex items-center gap-3">

            <Box className="w-10 h-10 rounded-full bg-purple-100 text-[#793CC0] flex items-center justify-center font-bold">

              <FaUser />

            </Box>

            <Box>

              <Typography variant="body2" className="font-semibold text-sm text-black">
                {item.name}
              </Typography>

              <Typography variant="caption" className="text-xs text-black">
                {item.address}
              </Typography>

            </Box>

          </Box>

        </td>

        <td className="px-6 py-5 text-sm text-black whitespace-nowrap">

          <FaPhone className=" mr-2 text-black" />

          {item.phone}

        </td>

        <td className="px-6 py-5 text-sm text-black">

          <FaEnvelope className="inline mr-2 text-black" />

          {item.email}

        </td>

        <td className="px-6 py-5">

          <Typography
            component="span"
            className="px-3 py-1.5 rounded-full bg-purple-100 text-[#793CC0] text-xs font-semibold"
          >
            {item.category}
          </Typography>

        </td>

        <td className="px-6 py-5">

          <Box className="flex justify-center gap-3">

            <Link
              to={`/view-contact/${item.id}`}
              className="text-[#793CC0] hover:scale-110 transition"
            >
              <FaEye />
            </Link>

            <Link
              to={`/edit-contact/${item.id}`}
              className="text-blue-500 hover:scale-110 transition"
            >
              <FaEdit />
            </Link>

            <button
              onClick={() => deleteContact(item.id)}
              className="text-red-400 hover:scale-110 transition"
            >
              <FaTrash />
            </button>

          </Box>

        </td>

      </tr>

    ));

  } else {

    contactData = (
      <tr>

        <td
          colSpan="5"
          className="text-center py-10 text-gray-700 font-semibold"
        >
          No contacts found
        </td>

      </tr>
    );

  }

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

      <Box className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">

        <Box>

          <Typography variant="body2" className="text-sm text-white font-semibold mb-2">
            CONTACT MANAGEMENT
          </Typography>

          <Typography variant="h4" className="text-3xl font-bold text-white">
            Contact List
          </Typography>

          <Typography variant="body1" className="text-white mt-2">
            View and organize all your contacts in one place.
          </Typography>

        </Box>

        <Link
          to="/add-contact"
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-linear-to-r from-[#793CC0] to-[#C04C9B] text-black text-sm font-semibold shadow-lg shadow-purple-200"
        >
          <FaUserPlus />
          Add New Contact
        </Link>

      </Box>

      <Box className="bg-purple-300 rounded-2xl border border-purple-100 shadow-[0_8px_30px_rgba(80,40,120,0.06)] overflow-hidden">

        <Box className="bg-linear-to-r from-[#351a54] to-[#C04C9B] p-6 text-white">

          <Box className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            <Box>

              <Typography variant="h6" className="text-lg font-bold">
                All Contacts
              </Typography>

              <Typography variant="body2" className="text-sm text-white mt-1">
                Manage your saved contacts
              </Typography>

            </Box>

            <Box className="flex flex-col sm:flex-row gap-3">

              <Box className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 bg-[#FCFAFE]">

                <FaSearch className="text-[#290051]" />

                <input
                  type="text"
                  placeholder="Search contacts..."
                  value={filterData.search}
                  onChange={(e) =>
                    setFilterData({
                      ...filterData,
                      search: e.target.value
                    })
                  }
                  className="outline-none bg-transparent text-sm text-gray-500"
                />

              </Box>

              <Box className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 bg-[#FCFAFE]">

                <FaFilter className="text-[#290051]" />

                <select
                  value={filterData.category}
                  onChange={(e) =>
                    setFilterData({
                      ...filterData,
                      category: e.target.value
                    })
                  }
                  className="outline-none bg-transparent text-sm text-gray-500"
                >

                  <option>All Categories</option>
                  <option>Family</option>
                  <option>Friends</option>
                  <option>Work</option>

                </select>

              </Box>

            </Box>

          </Box>

        </Box>

        <Box className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-[#290053]">

              <tr className="text-xs uppercase tracking-wider text-white">

                <th className="px-6 py-4 font-semibold">Contact</th>

                <th className="px-6 py-4 font-semibold">Phone</th>

                <th className="px-6 py-4 font-semibold">Email</th>

                <th className="px-6 py-4 font-semibold">Category</th>

                <th className="px-6 py-4 font-semibold text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {contactData}

            </tbody>

          </table>

        </Box>

        <Box className="px-6 py-5 border-t border-gray-100 flex flex-col sm:flex-row justify-between gap-2 text-sm text-black">

          <Typography variant="h6" className="text-xl font-bold text-black tracking-wide">

            Contact

            <Box component="span" className="text-purple-800">
              Hub
            </Box>

          </Typography>

        </Box>

      </Box>

    </Box>
  );
}

export default ContactList;