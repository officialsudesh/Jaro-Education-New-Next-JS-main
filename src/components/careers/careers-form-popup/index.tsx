import React from "react";
import { Modal } from "react-bootstrap";
import UploadModal from "@/components/careers/UploadModal/index";
import exited from "../ExcitedWork/exitedwork.module.scss";
interface popupProps {
  showModal: boolean;
  handleHide: () => void;
}
const CareersForm = ({ showModal = false, handleHide }: popupProps) => {
  return (
    <>
      {" "}
      <Modal
        className="jar-modal-lg"
        show={showModal}
        onHide={handleHide}
        centered
      >
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body className={`${exited["jar-modal-body"]}`}>
          <UploadModal contact_info={[]} checkboxes={[]} />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default CareersForm;
