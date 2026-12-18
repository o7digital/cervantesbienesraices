"use client"
import { CmsText } from "@/components/studio/SiteContent";
import { useState } from "react";
import Link from "next/link";
import { toast } from 'react-toastify';
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import Image from "next/image";

import OpenEye from "@/assets/images/icon/icon_68.svg";

interface FormData {
   name: string;
   email: string;
   password: string;
}

const RegisterForm = () => {

   const schema = yup
      .object({
         name: yup.string().required().label("Name"),
         email: yup.string().required().email().label("Email"),
         password: yup.string().required().label("Password"),
      })
      .required();

   const { register, handleSubmit, reset, formState: { errors }, } = useForm<FormData>({ resolver: yupResolver(schema), });
   const onSubmit = (data: FormData) => {
      const notify = () => toast('Registration successfully', { position: 'top-center' });
      notify();
      reset();
   };

   const [isPasswordVisible, setPasswordVisibility] = useState(false);

   const togglePasswordVisibility = () => {
      setPasswordVisibility(!isPasswordVisible);
   };

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
         <div className="row">
            <div className="col-12">
               <div className="input-group-meta position-relative mb-25">
                  <CmsText as="label" field="components.forms.RegisterForm.label.1" kind="text">Name*</CmsText>
                  <input type="text" {...register("name")} placeholder="Zubayer Hasan" />
                  <p className="form_error">{errors.name?.message}</p>
               </div>
            </div>
            <div className="col-12">
               <div className="input-group-meta position-relative mb-25">
                  <CmsText as="label" field="components.forms.RegisterForm.label.2" kind="text">Email*</CmsText>
                  <input type="email" {...register("email")} placeholder="Youremail@gmail.com" />
                  <p className="form_error">{errors.email?.message}</p>
               </div>
            </div>
            <div className="col-12">
               <div className="input-group-meta position-relative mb-20">
                  <CmsText as="label" field="components.forms.RegisterForm.label.3" kind="text">Password*</CmsText>
                  <input type={isPasswordVisible ? "text" : "password"} {...register("password")} placeholder="Enter Password" className="pass_log_id" />
                  <span className="placeholder_icon"><span className={`passVicon ${isPasswordVisible ? "eye-slash" : ""}`}><Image onClick={togglePasswordVisibility} src={OpenEye} alt="" /></span></span>
                  <p className="form_error">{errors.password?.message}</p>
               </div>
            </div>
            <div className="col-12">
               <div className="agreement-checkbox d-flex justify-content-between align-items-center">
                  <div>
                     <input type="checkbox" id="remember2" />
                     <label htmlFor="remember2">By hitting the &quot;Register&quot; button, you agree to the <CmsText as={Link} field="components.forms.RegisterForm.Link.1" kind="text" linkField="components.forms.RegisterForm.href.1" href="#">Terms conditions</CmsText> & <CmsText as={Link} field="components.forms.RegisterForm.Link.2" kind="text" linkField="components.forms.RegisterForm.href.2" href="#">Privacy Policy</CmsText></label>
                  </div>
               </div>
            </div>
            <div className="col-12">
               <CmsText as="button" field="components.forms.RegisterForm.button.1" kind="text" type="submit" className="btn-two w-100 text-uppercase d-block mt-20">SIGN UP</CmsText>
            </div>
         </div>
      </form>
   )
}

export default RegisterForm;