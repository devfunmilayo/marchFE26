import axios from "axios";
import { useFormik } from "formik";
import { jwtDecode } from "jwt-decode";
import React from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import * as yup from "yup";


const Login = () => {
  const cookies = new Cookies()
  let navigate = useNavigate()
let formik = useFormik({
    initialValues: {
    //   firstname: "",
    //   lastname: "",
      email: "",
      password: "",
    },
    onSubmit: async(values) => {
        console.log(values);
        try {
            const response = await axios.post("https://marchbe26-m1c9.onrender.com/api/v1/login", values)
            console.log(response.data);
            console.log(response.status);

            if (response.status == 200) {
              console.log("hello");
              const token = response.data.data.token
              const decoded = await jwtDecode(token)
              console.log(decoded);
              
              cookies.set("token",token,  {
                expires: new Date(decoded.exp* 1000)
              })
              navigate("/")
              
            }
            
        } catch (error) {
            console.log(error);
            alert("error logging user")
            
        }
        
    },

    validationSchema: yup.object({
    //   firstname: yup.string().required("first name is required"),
    //   lastname: yup.string().required("last name is required"),
      email: yup
        .string()
        .required("email is required")
        .email("invalid email format"),
      password: yup
        .string()
        .required("Password is required")
        // .matches(
        //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/ ,
        //   "Password too weak ",
        // ),
    }),
    //meaning of Schema
  });
  // console.log(formik.values);
  // console.log(formik.errors);
  console.log(formik.touched);

  return (
    <div>
      {/* <input
        type="text"
        placeholder="first name"
        name="firstname"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      <br />
      {formik.touched.firstname && formik.errors.firstname && (
        <small className="text-danger">{formik.errors.firstname}</small>
      )}
      <br />

      <input
        type="text"
        placeholder="last name"
        name="lastname"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      <br />
      {formik.touched.lastname && formik.errors.lastname && (
        <small className="text-danger">{formik.errors.lastname}</small>
      )} */}
      {/* <br /> */}
      <input
        type="email"
        placeholder="email"
        name="email"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      <br />
      {formik.touched.email && formik.errors.email && (
        <small className="text-danger">{formik.errors.email}</small>
      )}
      <br />
      <input
        type="text"
        placeholder="Password"
        name="password"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      <br />
      {formik.touched.password && formik.errors.password && (
        <small className="text-danger">{formik.errors.password}</small>
      )}
      <br />

      <button type="submit" onClick={formik.handleSubmit} >
        {formik.isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
};
export default Login;
