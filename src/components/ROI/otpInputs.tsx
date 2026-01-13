import React, { useState, useRef, useEffect } from "react";
import { Form } from "react-bootstrap";
import styles from "./blueCard.module.scss";

interface OTPFormProps {
  formValues: { email: string };
  onSuccessMessage: (message: string) => void;
}

const OTPForm: React.FC<OTPFormProps> = ({ formValues, onSuccessMessage }) => {
  const [otpIsConfirmation, setOtpIsConfirmation] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [resendTimer, setResendTimer] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [verifyingStatus, setverifyingStatus] = useState(false);

  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const otpCode = otp.join("");

  const inputRefs = useRef<HTMLInputElement[]>([]);

  useEffect(() => {
    console.log("Current email:", isDisabled);
  }, [formValues]);

  const handleVerify = async () => {
    setverifyingStatus(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}verify`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formValues?.email,
            otp: otpCode,
          }),
        }
      );

      console.log("Response Status:", response.status);
      if (!response.ok) {
        alert("Failed to verify OTP. Please try again.");
        setOtpIsConfirmation(false);
      }

      const data = await response.json();
      // console.log("OTP Response Data:", data);
      if (data.status === "success") {
        setOtpIsConfirmation(true);
        onSuccessMessage("OTP Verified Successfully!");
      }
      setverifyingStatus(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to verify OTP. Please try again.");
    }
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    setIsDisabled(newOtp.includes(""));
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendOTP = () => {
    setOtp(["", "", "", ""]);
    setIsDisabled(true);
    setIsResendDisabled(true);
    setResendTimer(60);
    handleVerify();
    alert("New OTP sent!");
  };

  useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setIsResendDisabled(false);
    }
  }, [resendTimer]);

  return (
    <>
      {otpIsConfirmation ? (
        "OTP Verified"
      ) : (
        <div className={`mt-4 ${styles.step_input}`}>
          <Form.Label>Enter OTP</Form.Label>
          <div
            className={`d-flex align-items-center justify-content-between flex-lg-nowrap flex-wrap ${styles.otpwrps}`}
          >
            {otp.map((digit, index) => (
              <Form.Control
                placeholder="0"
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) =>
                  handleKeyDown(
                    index,
                    e as React.KeyboardEvent<HTMLInputElement>
                  )
                }
                ref={(el) => {
                  if (el) inputRefs.current[index] = el;
                }}
                className={`text-center ${styles.otpInput}`}
              />
            ))}
            <div
              onClick={handleVerify}
              // disabled={isDisabled}
              className="btnwhite pointer"
            >
              {verifyingStatus ? "verifying.." : "Verify"}
            </div>
            {!isResendDisabled ? (
              <p onClick={handleResendOTP} className="flexnone pointer">
                <strong>Resend OTP</strong>
              </p>
            ) : (
              <p className="flexnone">
                <strong>Resend OTP</strong> in {resendTimer}s
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default OTPForm;
