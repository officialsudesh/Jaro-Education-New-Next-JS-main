import React, {useState, useEffect} from "react";
import styles from "./leadgen.module.scss";
import {Spinner} from "react-bootstrap";
import {useRecaptcha} from "@/hooks/useRecaptcha";

interface OtpProps {
  phone: string;
  onChange?: (otpArray: string[]) => void;
  onVerify?: () => void;
  successsmsg: boolean;
  otpValidated?: (otpDone: boolean) => void;
  disbaleGetOtp60s: (timer: number) => void;
}

const Otp: React.FC<OtpProps> = ({
  phone,
  onChange,
  onVerify,
  successsmsg = false,
  otpValidated,
  disbaleGetOtp60s,
}) => {
  // const [otpValidated, setVerifying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);

  const [timer, setTimer] = useState(60);
  const [isVerified, setIsVerified] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [verifiedTextVisible, setVerifiedTextVisible] = useState(false);
  const [OtpNumWrong, setOtpNumWrong] = useState(false);

  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const otpCode = otp.join("");

  const {executeRecaptcha} = useRecaptcha();

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value) || isVerified) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    onChange?.(updatedOtp);

    if (value && index < otp.length - 1) {
      const nextInput = document.getElementById(
        `otp-${index + 1}`
      ) as HTMLInputElement;
      if (nextInput && !nextInput.disabled) {
        nextInput.focus();
      }
    }
  };

  const handleVerify = async () => {
    const trimmedOtp = otpCode.trim();

    if (trimmedOtp.length < 4) {
      // alert("Please enter the full 4-digit OTP.");
      setOtpNumWrong(true);
      return;
    }

    setVerifying(true);
    setVerifiedTextVisible(false); // Reset before verifying
    setOtpNumWrong(false); // Reset before verifying
    otpValidated?.(false);
    if (!executeRecaptcha) return;
    const rectoken = await executeRecaptcha("needassistanceform");
    if (!rectoken) console.log("reCAPTCHA failed, try again.");
    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}verify-otp-mobile`,
        `/api/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phone: `${phone}`,
            otp: trimmedOtp,
            recaptcha: rectoken,
          }),
        }
      );

      if (!response.ok) {
        // alert("Failed to verify OTP. Please try again.");
        otpValidated?.(false);
        setOtpNumWrong(true);
        return;
      }

      const data = await response.json();
      // console.log("OTP verify response:", data);

      // if (data.status === "success" || data.success || data.status === true) {
      if (data.recaptchatoken && data.success ) {
        // Wait 2 seconds for "Verifying"
        otpValidated?.(true);
        setTimeout(() => {
          setVerifiedTextVisible(true); // Now show "Verified"

          // Wait 2 more seconds for "Verified"
          setTimeout(() => {
            setIsVerified(true); // Final state
            setShowSuccess(true);
            onVerify?.();

            // Success message disappears after 5 seconds
            setTimeout(() => {
              // setShowSuccess(false);
              setVerifiedTextVisible(false);
            }, 1500);
          }, 1000);
        }, 1000);
      } else {
        otpValidated?.(false);
        // alert(data.message ||
        //  "Invalid OTP. Please try again.");
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      // alert("Something went wrong. Please try again.");
    } finally {
      // Keep "verifying" true until transitions are done
      setTimeout(() => setVerifying(false), 3000);
    }
    setOtpNumWrong(false);
  };

  const sendOTP = async () => {
    if (!executeRecaptcha) return;
    const rectoken = await executeRecaptcha("needassistanceform");
    if (!rectoken) console.log("reCAPTCHA failed, try again.");
    otpValidated?.(false);
    // setOtpVerificationDone(true);
    // setIsOtpVerified(false); // Reset here when starting fresh
    try {
      // setShowOTP(false);
      // setsuccededform(false);
      const response = await fetch(`/api/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: phone,
          recaptcha: rectoken,
        }),
      });
      if (response.ok) {
        // alert('OTP sent successfully!');
        // setShowOTP(true);
        // setOtpVerificationDone(false);
        // otpValidated?.(true);
      } else {
        // alert("Failed to send OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  const handleResend = async () => {
    otpValidated?.(false);
    setOtp(["", "", "", ""]);
    setTimer(60);
    setIsVerified(false);
    setShowSuccess(false);
    sendOTP();
    const firstInput = document.getElementById("otp-0") as HTMLInputElement;
    firstInput?.focus();
  };

  useEffect(() => {
    const timerId = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!loading) {
      const firstInput = document.getElementById("otp-0");
      firstInput?.focus();
    }
  }, [loading]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!loading && timer > 0 && !isVerified) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);

        disbaleGetOtp60s?.(timer);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [loading, timer, isVerified]);

  return (
    <>
      {loading ? (
        <Spinner
          animation="grow"
          className="d-block mx-auto my-4"
          variant="primary"
        />
      ) : showSuccess ? (
        <div
          className={`alert alert-success mt-3 text-center fs-14 py-2 ${
            successsmsg ? "d-none" : "d-block"
          }`}>
          Your phone number has been successfully verified!
        </div>
      ) : (
        !isVerified && (
          <div className={styles.otpVerify}>
            <p>
              An OTP has been sent to <strong>+91 {phone}</strong>. Please enter
              it below to verify your phone.
            </p>
            <h6>Enter OTP</h6>
            <div className="d-lg-flex align-items-center gap-3 mt-2 flex-wrap">
              <div className="d-flex justify-content-between justify-content-lg-start gap-3 mb-lg-0 mb-4">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !otp[index] && index > 0) {
                        const prevInput = document.getElementById(
                          `otp-${index - 1}`
                        ) as HTMLInputElement;
                        prevInput?.focus();
                      }
                    }}
                    className={`${styles.otpInput} form-control text-center`}
                    disabled={isVerified}
                  />
                ))}
              </div>
              <div className=" mb-4 mb-lg-0 pointer">
                <span
                  className={`${styles.verifyButton} text-dark me-3 `}
                  onClick={handleVerify}
                  // disabled={verifying}
                >
                  {verifying
                    ? verifiedTextVisible
                      ? "Verified"
                      : "Verifying"
                    : "Verify"}

                  {/* {verifying ? verifiedTextVisible ? 'Verified' : 'Verifying': 'Verify'} */}
                </span>
              </div>
              <div>
                {timer > 0 ? (
                  <span className="text-cgray">Resend OTP in {timer} sec</span>
                ) : (
                  <button
                    className={`${styles.verifyButton} text-dark   `}
                    onClick={handleResend}>
                    Resend OTP
                  </button>
                )}
              </div>
            </div>
            {OtpNumWrong && <span className="err mt-2"> Wrong otp</span>}
          </div>
        )
      )}
    </>
  );
};

export default Otp;
