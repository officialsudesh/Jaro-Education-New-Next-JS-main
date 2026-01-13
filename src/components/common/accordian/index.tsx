import Accordion from "react-bootstrap/Accordion";
import styles from "./accordian.module.scss"
import { AllCollapseExampleProps } from "@/type/courseDetails";

  const Accordian: React.FC<AllCollapseExampleProps> = ({ items }) => {
  return (
    <Accordion className={`${styles['jar-accordian']} jar-accordian-overide`}>
      {items.map((item, index) => (
        <Accordion.Item className={styles['jar-accordian__item']} eventKey={index.toString()} key={index}>
          <Accordion.Header><div className={styles['jar-accordian__heading']} dangerouslySetInnerHTML={{ __html: `${item.post_title}` }}></div></Accordion.Header>
          <Accordion.Body className={styles['jar-accordian__body']} dangerouslySetInnerHTML={{ __html: `${item.content}` }}></Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}

export default Accordian;
