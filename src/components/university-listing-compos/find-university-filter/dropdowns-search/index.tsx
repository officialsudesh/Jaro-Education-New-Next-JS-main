import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import styles from "./searchdd.module.scss";
import SearchDDCompo from "./search-dd/searchcompo";
import ddArrow from "../../../../../public/svgs/searchSVG.svg";
import Image from "next/image";

interface dropdownSearchProps {
  unversitieslist: listArr[];
  courselist: listArr[];
}
interface listArr {
  name: string;
  slug: string;
}
const DropdownSearchCompo = ({
  unversitieslist,
  courselist,
}: dropdownSearchProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isWebdevise, setisWebdesive] = useState(true);
  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 769) {
        closePopup();
        setisWebdesive(false);
      } else {
        openPopup();
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // console.log(courselist, unversitieslist, "searchData");
  return (
    <div className={`${styles.heroSec} ${isOpen ? styles.open_popup : ""}`}>
      <div className="rightgradient"></div>

      <Container>
        <div
          className={`${styles.heroSec__wraphold} ${
            isOpen ? styles.open_popup_position : ""
          }  `}
        >
          <div
            className={`${styles.heroSec__wraphold__wrap} ${
              isWebdevise ? "jsbanner-element" : ""
            }`}
          >
            <div className={`${isOpen ? styles.open_popup_bg : ""}`}>
              <div className={`${styles.heroSec__searchwrap}`}>
                <div className={`${styles.heroSec__ddwrap}`}>
                  <div className={`${styles.heroSec__m_dd} d-block d-lg-none`}>
                    {!isOpen && (
                      <div
                        onClick={openPopup}
                        className="d-flex gap-3 align-items-center"
                      >
                        <Image
                          src={ddArrow}
                          height={20}
                          width={20}
                          alt="..."
                          className="blackfilter m-1"
                        />
                        <div>
                          <p className="ffp-fw-400 fs-16"> Looking for</p>
                          <p className="fs-12 graylight-clr">
                            Any Course / Any University
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  {isOpen && (
                    <div className={`${styles.m_popupdd}`}>
                      <SearchDDCompo
                        closePopup={closePopup}
                        unviersities={unversitieslist as []}
                        courses={courselist as []}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default DropdownSearchCompo;
