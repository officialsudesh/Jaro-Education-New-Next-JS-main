import React from "react";
import Link from "next/link";
import { Container } from "react-bootstrap";

const Buttons = () => {
  return (
    <section>
      <Container>
        <div>
          <Link href={"/corporate-connect"} className="btnBlueOrg">
            <span className="labelUp">Connect with us</span>
            <span className="labelUp">Connect with us</span>
          </Link>
        </div>
        <div>
          <Link href={"/corporate-connect"} className="btnView">
            View Course
          </Link>
        </div>
        <div>
          <Link href={"/corporate-connect"} className="btnExplore">
            View more
          </Link>
        </div>
        <div>
          <Link href={"/corporate-connect"} className="btnwhite">
            View more
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default Buttons;
