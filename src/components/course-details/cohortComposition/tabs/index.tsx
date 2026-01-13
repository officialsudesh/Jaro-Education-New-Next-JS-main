// import React from "react";
// import Tab from "react-bootstrap/Tab";
// import Tabs from "react-bootstrap/Tabs";
// import TabContent from "./tabsContent";
// import styles from "./tabs.module.scss";
// import { MainTabVProps } from "@/type/courseDetails";

// const TabsComponent: React.FC<MainTabVProps> = ({ tabsvInfo }) => {
//   return (
//     <Tabs
//       defaultActiveKey={tabsvInfo[0]?.eventKey}
//       id="cohort-tabs"
//       className={`${styles["jar-tabs-vr"]} jar-tabs-overide jar-tabs-overide--vr mb-3`}
//     >
//       {tabsvInfo.map(({ eventKey, title, tablayout }) => (
//         <Tab key={eventKey} eventKey={eventKey} title={title}>
//           <TabContent
//             heading={tablayout.heading}
//             description={tablayout.description}
//             industry={tablayout.industry}
//             experience={tablayout.experience} 
//           />
//         </Tab>
//       ))}
//     </Tabs>
//   );
// };

// export default TabsComponent;




import React from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import TabContent from "./tabsContent";
import { MainTabVProps } from "@/type/courseDetails";
// import styles from "./tabs.module.scss";

const TabsComponent: React.FC<MainTabVProps> = ({ expcontent }) => {
  if (!expcontent || expcontent.length === 0) return null;

  return (
    <Tabs defaultActiveKey={expcontent[0]?.eventKey} id="cohort-tabs" className={`jar-tabs-overide--vr mb-3`}>
      {expcontent.map(({ tabtitle, heading, expheading, industrycard, experiencecard }, index) => (
        <Tab key={index} eventKey={tabtitle} title={tabtitle}>
          <TabContent
            heading={heading}
            expheading={expheading}
            industry={industrycard}
            experience={experiencecard}
          />
        </Tab>
      ))}
    </Tabs>
  );
};


export default TabsComponent;







