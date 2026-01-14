import { useState } from "react";

const FormValidation = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const validateField = (field, value) => {
    let error = "";

    if (field === "name" && value.trim() === "") {
      error = "Name is required";
    }

    if (field === "email" && (!value.includes("@") || !value.includes(".com"))) {
    error = "Email is invalid";
   }


    if (field === "password" && value.length < 6) {
      error = "Password must be at least 6 characters";
    }

    return error;
  };

  // ✅ validate full form on submit
  const validateForm = () => {
    let newErrors = {};

    Object.keys(form).forEach((field) => {
      const error = validateField(field, form[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({ ...prev, [name]: value }));

    // live validation (optional but good UX)
    setErrors(prev => ({
      ...prev,
      [name]: validateField(name, value)
    }));
  };

  // ✅ submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      alert("Form submitted successfully 🎉");
      console.log(form);

      // reset form
      setForm({ name: "", email: "", password: "" });
      setErrors({});
    }
  };

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />
      {errors.password && <p className="error">{errors.password}</p>}

      <button type="submit">Submit</button>
    </form>
  );
};

export default FormValidation;
