import React, { useState } from "react";
import "./Signup.css";

function Register() {
  const [data, setData] = useState({
    name: "",
    emailId: "",
    phone: "",
    pwd: "",
    confirmPwd: "",
    userType: "",
    accepted: false,
    avatar: "",
  });

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePhoto = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    const fileReader = new FileReader();
    fileReader.onload = () => {
      setData((prev) => ({
        ...prev,
        avatar: fileReader.result,
      }));
    };
    fileReader.readAsDataURL(selectedFile);
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (data.pwd !== data.confirmPwd) {
      alert("Both passwords must be identical.");
      return;
    }

    if (!data.accepted) {
      alert("You must accept the terms before continuing.");
      return;
    }

    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExists = savedUsers.some(
      (u) => u.emailId === data.emailId
    );

    if (alreadyExists) {
      alert("An account with this email already exists.");
      return;
    }

    const userObject = {
      fullName: data.name,
      email: data.emailId,
      mobile: data.phone,
      password: data.pwd,
      role: data.userType,
      profileImage: data.avatar,
    };

    localStorage.setItem(
      "users",
      JSON.stringify([...savedUsers, userObject])
    );

    alert("Account created successfully!");

    setData({
      name: "",
      emailId: "",
      phone: "",
      pwd: "",
      confirmPwd: "",
      userType: "",
      accepted: false,
      avatar: "",
    });
  };

  return (
    <div className="register-wrapper">
      <div className="register-box">
        <h2>Register New Account</h2>

        <form onSubmit={submitForm}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            required
            value={data.name}
            onChange={handleInput}
          />

          <label>Email</label>
          <input
            type="email"
            name="emailId"
            placeholder="Enter your email address"
            required
            value={data.emailId}
            onChange={handleInput}
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            required
            value={data.phone}
            onChange={handleInput}
          />

          <label>Password</label>
          <input
            type="password"
            name="pwd"
            placeholder="Create password"
            required
            value={data.pwd}
            onChange={handleInput}
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPwd"
            placeholder="Re-enter password"
            required
            value={data.confirmPwd}
            onChange={handleInput}
          />

          <label>Select User Role</label>
          <select
            name="userType"
            value={data.userType}
            required
            onChange={handleInput}
          >
            <option value="">Choose role</option>
            <option value="citizen">Citizen</option>
            <option value="observer">Observer</option>
            <option value="analyst">Analyst</option>
            <option value="admin">Administrator</option>
          </select>

          <label>Profile Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhoto}
          />

          {data.avatar && (
            <div style={{ marginTop: "12px", textAlign: "center" }}>
              <img
                src={data.avatar}
                alt="User Preview"
                style={{
                  width: "90px",
                  height: "90px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "3px solid #4f46e5",
                }}
              />
            </div>
          )}

          <div className="policy-check">
            <input
              type="checkbox"
              name="accepted"
              checked={data.accepted}
              onChange={handleInput}
            />
            <span>I accept the Terms and Conditions</span>
          </div>

          <button type="submit" className="register-btn">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;