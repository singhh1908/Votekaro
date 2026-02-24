import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CitizenForm.css";

function CitizenVerificationForm() {

  const router = useNavigate();

  /* ===== GET LOGGED USER ===== */

  const loggedUser =
    JSON.parse(localStorage.getItem("currentUser")) ||
    JSON.parse(sessionStorage.getItem("currentUser"));

  /* ===== ACCESS CONTROL ===== */

  useEffect(() => {
    if (!loggedUser) {
      alert("Login required to access this page.");
      router("/login");
      return;
    }

    if (loggedUser.role !== "citizen") {
      alert("Only citizen accounts are allowed here.");
      router("/login");
    }
  }, [router, loggedUser]);

  /* ===== FORM STATE ===== */

  const [form, setForm] = useState({
    name: "",
    guardian: "",
    birthDate: "",
    age: "",
    gender: "",
    nationality: "Indian",
    email: loggedUser ? loggedUser.email : "",
    phone: "",
    alternatePhone: "",
    aadhaarNumber: "",
    voterNumber: "",
    proofType: "",
    addressLine: "",
    city: "",
    district: "",
    state: "",
    pinCode: "",
    constituency: "",
    boothNumber: ""
  });

  /* ===== AGE CALCULATION ===== */

  const getAge = (date) => {
    const dob = new Date(date);
    const today = new Date();

    let years = today.getFullYear() - dob.getFullYear();
    const monthCheck = today.getMonth() - dob.getMonth();

    if (
      monthCheck < 0 ||
      (monthCheck === 0 && today.getDate() < dob.getDate())
    ) {
      years--;
    }

    return years;
  };

  /* ===== HANDLE INPUT ===== */

  const updateField = (e) => {
    const { name, value } = e.target;

    if (name === "birthDate") {
      const calculatedAge = getAge(value);
      setForm({ ...form, birthDate: value, age: calculatedAge });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  /* ===== SUBMIT FORM ===== */

  const submitVerification = (e) => {
    e.preventDefault();

    const storedCitizens =
      JSON.parse(localStorage.getItem("citizens")) || [];

    const duplicateAadhaar = storedCitizens.find(
      (c) => c.aadhaarNumber === form.aadhaarNumber
    );

    if (duplicateAadhaar) {
      alert("This Aadhaar number is already registered.");
      return;
    }

    const alreadyApplied = storedCitizens.find(
      (c) => c.userEmail === loggedUser.email
    );

    if (alreadyApplied) {
      alert("You have already submitted this verification form.");
      return;
    }

    const citizenEntry = {
      ...form,
      userEmail: loggedUser.email,
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(
      "citizens",
      JSON.stringify([...storedCitizens, citizenEntry])
    );

    alert("Verification form submitted successfully ✅");

    router("/citizen-dashboard");
  };

  /* ===== UI ===== */

  return (
    <div className="citizen-wrapper">
      <div className="citizen-form-container">

        <h2>Citizen Verification Application</h2>

        <form onSubmit={submitVerification}>

          <h3>Personal Information</h3>
          <div className="grid">
            <input name="name" value={form.name} placeholder="Full Name" required onChange={updateField} />
            <input name="guardian" value={form.guardian} placeholder="Guardian Name" required onChange={updateField} />
            <input type="date" name="birthDate" value={form.birthDate} required onChange={updateField} />
            <input value={form.age} placeholder="Age" readOnly />

            <select name="gender" value={form.gender} required onChange={updateField}>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <input value="Indian" readOnly />
          </div>

          <h3>Contact Information</h3>
          <div className="grid">
            <input type="email" value={form.email} readOnly />
            <input type="tel" name="phone" value={form.phone} placeholder="Mobile Number" required onChange={updateField} />
            <input type="tel" name="alternatePhone" value={form.alternatePhone} placeholder="Alternate Contact" onChange={updateField} />
          </div>

          <h3>Identity Details</h3>
          <div className="grid">
            <input name="aadhaarNumber" value={form.aadhaarNumber} placeholder="Aadhaar Number" required onChange={updateField} />
            <input name="voterNumber" value={form.voterNumber} placeholder="Voter ID" required onChange={updateField} />

            <select name="proofType" value={form.proofType} required onChange={updateField}>
              <option value="">Select Proof Type</option>
              <option>Aadhaar</option>
              <option>Voter ID</option>
              <option>Passport</option>
            </select>

            <input type="file" />
          </div>

          <h3>Residential Address</h3>
          <div className="grid">
            <input name="addressLine" value={form.addressLine} placeholder="Street Address" required onChange={updateField} />
            <input name="city" value={form.city} placeholder="City" required onChange={updateField} />
            <input name="district" value={form.district} placeholder="District" required onChange={updateField} />
            <input name="state" value={form.state} placeholder="State" required onChange={updateField} />
            <input name="pinCode" value={form.pinCode} placeholder="Pincode" required onChange={updateField} />
            <input name="constituency" value={form.constituency} placeholder="Constituency" required onChange={updateField} />
            <input name="boothNumber" value={form.boothNumber} placeholder="Booth Number" required onChange={updateField} />
          </div>

          <button type="submit" className="submit-btn">
            Submit Application
          </button>

        </form>
      </div>
    </div>
  );
}

export default CitizenVerificationForm;