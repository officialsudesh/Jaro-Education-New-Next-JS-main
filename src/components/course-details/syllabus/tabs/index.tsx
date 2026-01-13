import React from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import TabContent from "./tabsContent";
import { TabsComponentProps } from "@/type/courseDetails";
import styles from "./tabs.module.scss";

const TabsComponent: React.FC<TabsComponentProps> = ({ tabData }) => {
  return (
    <Tabs
      defaultActiveKey={tabData[0]?.semnavlist}
      id="course-tabs"
      className={`${styles["jar-tabs-hr"]} jar-tabs-overide mb-3`}
    >
      {tabData.map(
        (
          {
            semnavlist,
            heading,
            subheading,
            faculty_points,
            points,
            pointstitle,
          },
          index
        ) => (
          <Tab key={index} eventKey={semnavlist} title={semnavlist}>
            <TabContent
              heading={heading}
              subheading={subheading}
              faculty_points={faculty_points}
              keyPointers={points}
              pointstitle={pointstitle}
            />
          </Tab>
        )
      )}
    </Tabs>
  );
};

export default TabsComponent;
