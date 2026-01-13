import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "react-bootstrap";
import styles from "./timestamp.module.scss";
import { SkillTimerStamperProps } from "@/type/skillgapinterface";

const SkillOfferEnds : React.FC<SkillTimerStamperProps> = ({cta_link_text, cta_url}) => {
  const [timeLeft, setTimeLeft] = useState(11 * 60 * 60); // 10 hours in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <section className={`${styles.OfferEnds}`}>
      <Container>
        <div className="d-md-flex justify-content-between align-items-center">
          <h5>Free <span>₹1499</span> (offer ends in {formatTime(timeLeft)})</h5>
          <div>
            <Link href={`${cta_url}`} className="btnView">{cta_link_text}</Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SkillOfferEnds;
