import React, { useContext } from "react";
import { FormContext } from "../context/FormContext";

const Success = () => {
  const { formData } = useContext(FormContext);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Registration Successful 🎉</h2>
      <h3>Your Details:</h3>
      <p><strong>Username:</strong> {formData.username}</p>
      <p><strong>Password:</strong> {formData.password}</p>
      <p><strong>Big Text:</strong> {formData.bigText}</p>
      <p><strong>Pin Code:</strong> {formData.pinCode}</p>
      <p><strong>Email:</strong> {formData.email}</p>
    </div>
  );
};

export default Success;
