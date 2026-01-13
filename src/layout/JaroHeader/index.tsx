import React from "react";
import {Container, Navbar} from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import styles from "./jaroheader.module.scss";
import {JaroConnectHeaderProps} from "@/type/jaro-connect";

const JaroHeader: React.FC<JaroConnectHeaderProps> = ({
  jaroconnect_header_log,
  jaroconnect_header_cta_text,
  jaroconnect_header_cta_url,
}) => {
  return (
    <Container>
      <div className={styles["jar-logoheader"]}>
        <Link href="/" className="me-3">
          <Image
            src={jaroconnect_header_log}
            height={55}
            width={85}
            alt={"Jaro Connect Jaro Education"}
          />
        </Link>
        <Link
          href={jaroconnect_header_cta_url}
          className={`btnBlueOrg ${styles["jar-logoheader__btn"]}`}>
          <span className="labelUp">{jaroconnect_header_cta_text}</span>
          <span className="labelUp">{jaroconnect_header_cta_text}</span>
        </Link>
      </div>
    </Container>
  );
};

export default JaroHeader;
