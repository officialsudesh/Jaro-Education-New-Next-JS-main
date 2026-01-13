import Link from "next/link";
import React from "react";

const OTPsuccessScreen = () => {
  return (
    <div className="mx-auto d-flex align-items-center justify-content-center w-100 w-10 flex-column h-100 gap-4">
      <h4>OTP Verified Thank you for submiting </h4>
      <Link href={"/"} className="btnView">
        Go to Home
      </Link>
    </div>
  );
};

export default OTPsuccessScreen;
