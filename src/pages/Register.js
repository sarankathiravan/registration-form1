import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../context/FormContext";

export default function Register() {
  const { formData, setFormData } = useContext(FormContext);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Validation function
  const validate = () => {
    let tempErrors = {};

    // Username
    if (!formData.username.trim()) {
      tempErrors.username = "Username is required";
    }

    // Password
    const password = formData.password;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(password)) {
      tempErrors.password =
        "Password must have uppercase, lowercase, number, special char & min 6 chars";
    }
    if (password === formData.username) {
      tempErrors.password = "Password cannot be the same as username";
    }

    // Big text
    if (!formData.bigText.trim()) {
      tempErrors.bigText = "This field is required";
    }

    // Pin code
    if (!/^\d{6}$/.test(formData.pinCode)) {
      tempErrors.pinCode = "PIN code must be 6 digits";
    }

    // Email
    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      navigate("/success");
    }
  };

  // Optional: live validation on change
  useEffect(() => {
    validate();
  }, [formData]);

  return (
    <div>
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username: </label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
          />
          {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}
        </div>

        <div>
          <label>Password: </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        </div>

        <div>
          <label>Address: </label>
          <textarea
            value={formData.bigText}
            onChange={(e) =>
              setFormData({ ...formData, bigText: e.target.value })
            }
          />
          {errors.bigText && <p style={{ color: "red" }}>{errors.bigText}</p>}
        </div>

        <div>
          <label>Pin Code: </label>
          <input
            type="text"
            value={formData.pinCode}
            onChange={(e) =>
              setFormData({ ...formData, pinCode: e.target.value })
            }
          />
          {errors.pinCode && <p style={{ color: "red" }}>{errors.pinCode}</p>}
        </div>

        <div>
          <label>Email: </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
