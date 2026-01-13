interface sectionTitle {
  titletext: string;
}

export const SectionTitleFreeCource = ({ titletext }: sectionTitle) => {
  return (
    <div className="free-course">
      <h3
        className="text-center cmn_title raleway-ff"
        dangerouslySetInnerHTML={{ __html: `${titletext}` }}
      ></h3>
    </div>
  );
};
