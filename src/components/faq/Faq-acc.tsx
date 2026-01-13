import { FixedSizeList as List } from 'react-window';
import Accordion from 'react-bootstrap/Accordion';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // if not already imported

const FaqAccordionVirtual = ({ faqData }:any) => {
  const faqs = faqData?.data?.faq?.faqs || [];
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const Row = ({ index, style }:any) => {
    const el = faqs[index];
    const isOpen = activeKey === `${index}`;

    return (
      <div style={style}>
        <Accordion.Item
          eventKey={`${index}`}
          className="border-0 p-0 bg-transparent fq-element"
        >
          <Accordion.Header
            className="bg-transparent border-0 fs-16"
            onClick={() => setActiveKey(isOpen ? null : `${index}`)}
          >
            <h5
              dangerouslySetInnerHTML={{ __html: el.title }}
              className="m-0"
            />
          </Accordion.Header>
          {isOpen && (
            <Accordion.Body className="bg-transparent border-0 px-0">
              <div
                dangerouslySetInnerHTML={{ __html: el.content }}
              ></div>
            </Accordion.Body>
          )}
        </Accordion.Item>
      </div>
    );
  };

  return (
    <>
      {faqs.length > 0 ? (
        <Accordion activeKey={activeKey}>
          <List
            height={600} // adjust height of the scroll area
            itemCount={faqs.length}
            itemSize={100} // estimated height per item
            width="100%"
          >
            {Row}
          </List>
        </Accordion>
      ) : (
        "No Results"
      )}
    </>
  );
};

export default FaqAccordionVirtual;
