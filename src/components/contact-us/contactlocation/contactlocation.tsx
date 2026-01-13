import React from "react";
import {Col, Row} from "react-bootstrap";
import styles from "./contactlocation.module.scss";
import Image from "next/image";
import locationImg from "../../../../public/svgs/locationlogosvg.svg";
import locationlogo from "../../../../public/svgs/locatioins.svg";
import callsvg from "../../../../public/svgs/phone-icon.svg";
import timelogo from "../../../../public/svgs/timeing.svg";
interface locatoinProps {
  countryName: string;
  address: string;
  telNum: string;
  timings: string;
  currTime: string;
}

const ContactLocation = ({
  countryName,
  address,
  telNum,
  timings,
  currTime,
}: locatoinProps) => {
  return (
    <div className={styles.contactlocation}>
      <Row className="justify-content-between align-items-center pt-md-4 mt-5">
        <Col className="col-5">
          <div className={styles.contactlocation__content}>
            <h6 className={styles.fs_72}>{countryName}</h6>
            {currTime && <p className="fs-24">{currTime}</p>}
          </div>
        </Col>
        <Col className="col-5 text-end">
          <Image
            src={locationImg}
            width={180}
            height={140}
            alt="Jaro Education"
            className="img-fluid"
          />
        </Col>
      </Row>
      <ul
        className={`d-flex flex-column gap-3 mt-4 pt-3 ${styles.infolocation}`}>
        <li className="d-flex gap-2 align-items-center">
          <Image
            src={locationlogo}
            alt="Jaro Education"
            width={20}
            height={20}
          />
          <p className="fs-16">{address}</p>
        </li>
        <li className="d-flex gap-2 align-items-center">
          <Image
            src={callsvg}
            alt="Jaro Education"
            width={20}
            height={20}
            className="blackfilter"
          />
          <p className="fs-16">{telNum}</p>
        </li>
        <li className="d-flex gap-2 align-items-center">
          <Image src={timelogo} alt="Jaro Education" width={20} height={20} />{" "}
          <p className="fs-16">{timings}</p>
        </li>
      </ul>
    </div>
  );
};

export default ContactLocation;
