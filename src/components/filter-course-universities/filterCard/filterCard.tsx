import React from "react";
import {MdOutlineCalendarMonth} from "react-icons/md";
import {IoTimeOutline} from "react-icons/io5";
import {CiStar} from "react-icons/ci";
import {CiUser} from "react-icons/ci";
import styles from "./filtercard.module.scss";
import {Card} from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
// import cardImgLogo from "../../../../public/svgs/card-img-logo.svg";
// import cardHeader from "../../../../public/images/card-header.png";

interface filtercardprops {
  cardThumbImg: string;
  course_date: string;
  title: string;
  duration_date: string;
  duration_time: string;
  level: string;
  body_logo: string;
  stud_enrolled: string;
  read_time: string;
  regcta_text: string;
  regcta_url: string;
  body_label: string;
  publish_date: string;
}

const FilterCard: React.FC<filtercardprops> = ({
  cardThumbImg,
  body_label,
  course_date,
  title,
  duration_date,
  duration_time,
  level,
  body_logo,
  stud_enrolled,
  read_time,
  regcta_text,
  regcta_url,
  publish_date,
}) => {
  return (
    <Card className={styles.filterCard}>
      <div className="position-relative">
        <Image
          src={cardThumbImg}
          alt={"Jaro Education"}
          width={330}
          height={220}
          className={`img-fluid w-100  ${styles.filterCard__img}`}
          // object-fit-cover
        />
      </div>
      <Card.Body className={`d-flex justify-content-between gap-3 flex-column`}>
        {body_label === "news" && <p>{publish_date}</p>}

        {body_label !== "news" && (
          <p
            className={`d-flex align-items-center justify-content-between gap-2 text-capitalize`}>
            {body_label === "post" ? publish_date : body_label}
            {read_time === "0 Mins to Read" ? null : (
              <span className={styles.filterCard__badge}>{read_time}</span>
            )}
          </p>
        )}
        {title && <h6 dangerouslySetInnerHTML={{__html: title}}></h6>}
        {course_date && (
          <p className="d-flex align-items-center gap-2">
            <MdOutlineCalendarMonth size={22} className="opacity-75" /> Duration
            : {course_date}
          </p>
        )}

        {duration_date && (
          <p className="d-flex align-items-center gap-2">
            <MdOutlineCalendarMonth size={22} className="opacity-75" /> Duration
            : {duration_date}
          </p>
        )}

        {duration_time && (
          <p className="d-flex align-items-center gap-2">
            <IoTimeOutline size={22} className="opacity-75" /> Timing :{" "}
            {duration_time}
          </p>
        )}
        {stud_enrolled && (
          <p className="d-flex align-items-center gap-2">
            <CiUser size={22} className="opacity-75" />
            Students Enrolled : {stud_enrolled}
          </p>
        )}
        {level && (
          <p className="d-flex align-items-center gap-2">
            {" "}
            <CiStar size={22} className="opacity-75" />
            Level : {level}
          </p>
        )}

        {body_logo && (
          <div
            className={`d-flex align-items-center justify-content-between gap-2 `}>
            <Image
              src={body_logo}
              alt={"Jaro Education"}
              width={88}
              height={32}
            />
            {read_time === "0 Mins to Read" ? null : (
              <span className={styles.filterCard__badge}>{read_time}</span>
            )}
          </div>
        )}
        <div>
          {regcta_text && (
            <Link href={`${regcta_url}`} className="btn btnView">
              {" "}
              {regcta_text}
            </Link>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default FilterCard;
