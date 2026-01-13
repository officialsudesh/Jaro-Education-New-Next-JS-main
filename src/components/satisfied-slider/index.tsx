import { learnersProps } from "@/type/interface";
import SlickSliderDemo from "./SlickSliderDemo";

const SatisfiedSlider: React.FC<{ satisfiedData: learnersProps }> = ({
  satisfiedData,
}) => {
  return <SlickSliderDemo satisfiedData={satisfiedData} />;
};

export default SatisfiedSlider;
