import React from "react";
import {Col, Container, Row} from "react-bootstrap";
import styles from "./FeeStructure.module.scss";
import liststyles from "../common/listItems/list-items.module.scss";
import {FeeStructureProps} from "@/type/courseDetails";
import Image from "next/image";

const FeeStructure: React.FC<FeeStructureProps> = ({
  structure_image,
  heading,
  feestructure_card,
  list,
}) => {
  return (
    <Container>
      <Col className="mx-auto" md={12} lg={10}>
        <Row className="align-items-center">
          <div className="jar-bg-primary jar-radius-32 p-4">
            <h2
              dangerouslySetInnerHTML={{__html: heading}}
              className="cmn_title jar-clr-yaellow raleway-ff mb-3 mb-md-4"></h2>
            <div className={`${styles["jar-structure-grid"]}`}>
              {/* Left wrapper */}
              <div className={`${styles["jar-fee-fig"]}`}>
                <Image
                  className="jar-radius-32"
                  height={374}
                  width={333}
                  src={structure_image}
                  alt={heading}
                />
              </div>

              {/* Right wrapper */}
              <div className={`${liststyles["jar-structure-grid__left"]}`}>
                <ul
                  className={`${liststyles["jar-block-list"]} ${liststyles["jar-block-list--tick"]}`}>
                  {list.map((item, index) => (
                    <li
                      key={index}
                      className={`${liststyles["jar-block-list__item"]} ${liststyles["jar-block-list__item--tick"]}`}>
                      <div className={liststyles["tick-icon"]}>
                        <Image
                          height={16}
                          width={16}
                          src={item.listiconimage}
                          alt="Jaro Education"
                        />
                      </div>
                      {item.listtitle}
                      {item.sublistitem && (
                        <ul className={liststyles["sub-list"]}>
                          <li className={liststyles["sub-list__item"]}>
                            {item.sublistitem}
                          </li>
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>

                <div className={`${styles["jar-cards-group"]} pt-4`}>
                  {feestructure_card.map((fee, index) => (
                    <div
                      key={index}
                      className={`${styles["jar-cardprice"]} jar-rec jar-radius-32`}>
                      <p>{fee.cardtitle}</p>
                      <span className={`${styles["jar-cardprice__text"]}`}>
                        {fee.feelist}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Row>
      </Col>
    </Container>
  );
};

export default FeeStructure;
