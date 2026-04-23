import React from "react";
import { Routes, Route } from "react-router-dom";
import ContactUs from "./ContactUs";
import Donate from "./Donate";
import Home from "./Home";
import UserProfile from "./UserProfile"
import CaseProfile from "./CaseProfile";
import Fundraiser from "./Fundraiser";

import SuccessfullyCreated from "./SuccessfullyCreated";
import SuccessfulSignup from "./SuccessfulSignup";
import AdminHome from "./AdminHome";
import NgoRegisteration from "./NgoRegisteration";
import ManageCategory from "./ManageCategory";
import PostApproval from "./PostApproval";
import NGO from "./NGO";
import NgoDetails from "./NgoDetails";
import NgoCaseDetails from "./NgoCaseDetails";
import AdminLogin from "./AdminLogin";
import AdminSignup from "./AdminSignup";
import ManageNgo from "./ManageNgo";
import AddCategory from "./AddCategory";
import EditCategory from "./EditCategory";
import EditNGORegisteration from "./EditNGORegistration";
import Payment from "./Payment";
import Protected from "./Protected";

import Signup from "./Signup";
import Login from "./Login";

const MainRoutes = () => {
  return (
    <Routes>
      <Route exact path="/" element={<Home />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/donate" element={<Donate />} />
      <Route path="/userProfile" element={<UserProfile />} />
      <Route path="/cases/:id" element={<CaseProfile />} />
      <Route path="/successfullyCreated" element={<SuccessfullyCreated />} />
      <Route path="/successfulSignup" element={<SuccessfulSignup />} />
      <Route path="/fundraiser" element={<Protected><Fundraiser /></Protected>} />
      <Route path="/adminHome" element={<AdminHome />} />
      <Route path="/postApproval" element={<PostApproval />} />
      <Route path="/manageCategory" element={<ManageCategory />} />
      <Route path="/addCategory" element={<AddCategory />} />
      <Route path="/categories/:id" element={<EditCategory />} />
      <Route path="/ngoRegistration" element={<NgoRegisteration />} />
      <Route path="/ngoRegistration/:id" element={<NgoDetails />} />
      <Route path="/ngocasedetail/:id" element={<NgoCaseDetails />} />
      <Route path="/adminLogin" element={<AdminLogin />} />
      <Route path="/adminSignup" element={<AdminSignup />} />
      <Route path="/manageNgo" element={<ManageNgo />} />
      <Route path="/NGO" element={<NGO />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/edit-ngo-registration/:id" element={<EditNGORegisteration />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default MainRoutes;
