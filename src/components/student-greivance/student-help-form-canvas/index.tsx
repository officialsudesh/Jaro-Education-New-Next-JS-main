import StudentSupportFormOffcavas from "@/components/lead-gen/form-student-offcanvas";
import React from "react";
import { Offcanvas } from "react-bootstrap";
interface StudentHelpFormCanvasProps {
  handleClose: () => void;
  handleShow: () => void;
  show: boolean;
}
const StudentHelpFormCanvas: React.FC<StudentHelpFormCanvasProps> = ({
  handleClose,
  show,
}) => {
  return (
    <div className="parent-offcanvas-right">
      <Offcanvas
        show={show}
        onHide={handleClose}
        placement="end"
        className="parent-offcanvas-right"
        backdropClassName="waitlist-backdrop"
      >
        <Offcanvas.Header closeButton></Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <StudentSupportFormOffcavas />
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default StudentHelpFormCanvas;
