import React, {useEffect, useState} from "react";
// import styles from "./popupLaunch.module.scss";
import {Modal, Button} from "react-bootstrap";

const PopUpLaunch = () => {
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);

  useEffect(() => {
    setMounted(true); // Ensures this only runs client-side
  }, []);

  const handleClose = () => setShow(false);

  if (!mounted) return null; // Prevent SSR render mismatch

  return (
    <div className={`popUpLaunchOverlay`}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-10">
            <Modal
              className={`z-10k`}
              size="xl"
              aria-labelledby="contained-modal-title-vcenter"
              centered
              show={show}
              backdrop="static"
              keyboard={false}
              onHide={handleClose}>
              <Modal.Body className="p-0 rounded-5 ">
                <div className={` text-center popUpLaunchBox `}>
                  <button
                    onClick={handleClose}
                    className="btn-close btn-close-white position-absolute top-0 end-0 m-3 opacity-100"
                    aria-label="Close"></button>

                  <h5 className="fw-bold mb-4 text-white">
                    <span className="blastContainer">
                      🎉
                      {/* Add more confetti spans for density */}
                      {Array.from({length: 15}).map((_, i) => (
                        <span key={i} className="confetti"></span>
                      ))}
                    </span>{" "}
                    Welcome to Jaro Education
                    <span className="blastContainer">
                      🎉
                      {/* Add more confetti spans for density */}
                      {Array.from({length: 15}).map((_, i) => (
                        <span key={i} className="confetti"></span>
                      ))}
                    </span>
                  </h5>

                  <p className="mb-1 text-white">
                    We're excited to announce the official launch of our new
                    website!
                  </p>

                  <div className="text-center my-md-4 my-3">
                    <div
                      className="btnwhite px-4 fw-bold d-inline-block pointer"
                      onClick={handleClose}>
                      <span className="blackfilter">🔑</span>{" "}
                      <span>Unlock Opportunities</span> 🚀
                    </div>
                  </div>
                  <p className="text-white">
                    Learn. Grow. Transform with Jaro Education.
                  </p>
                </div>
              </Modal.Body>
            </Modal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopUpLaunch;
