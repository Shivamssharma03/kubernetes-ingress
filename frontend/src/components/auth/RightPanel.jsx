// src/components/auth/RightPanel.jsx
"use client";

import ResetForm from "./ResetForm";
import ChangePasswordForm from "./ChangePasswordForm";
import SigninForm from "./SigninForm";
import SignupForm from "./SignupForm";

const formComponents = {
  signup: SignupForm,
  signin: SigninForm,
  reset: ResetForm,
  changepassword: ChangePasswordForm,
};

export default function RightPanel({ variant }) {
  const FormComponent = formComponents[variant] || SignupForm;
  return (
    <div className="right-panel sm:w-[80%] w-[90%] flex justify-start h-full">
      <FormComponent />
    </div>
  );
}
