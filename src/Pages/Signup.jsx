import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import * as yup from "yup";

const Signup = () => {
    const [image, setimage] = useState(null)


    const onFileChange=(e)=>{
            console.log(e.target.files[0]);
            let file = e.target.files[0]
            setimage(e.target.files[0])
            let reader = new FileReader()

            reader.onloadend=()=>{
        console.log(reader.result);
        setimage(reader.result)
    };

            reader.readAsDataURL(file);
            
    };

    

let formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
    },
    onSubmit: async(values) => {
        console.log(values);
        try {
            const response = await axios.post("https://marchbe26-m1c9.onrender.com/api/v1/addUserToDB", 
              {...values, profileImage:image})
            console.log(response.data);
            console.log(response.status);

            if (response.status == 201) {
                alert("User created successfully")
                console.log(response.data);
                return
            }
            
        } catch (error) {
          if (error.response) {
            console.log(error.response.data);
            alert("Error creating user") 
            return;
         } else {
          console.log(error)
            alert("error creating user");
         }
        }
        
    },

    validationSchema: yup.object({
      firstname: yup.string().required("first name is required"),
      lastname: yup.string().required("last name is required"),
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

        <input type="file" onChange={(e)=>onFileChange(e)}/> <br />
      <input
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
      )} 
      { <br />}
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
export default Signup;
