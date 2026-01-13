import { useState } from "react";
import Image from "next/image";
import { Form, InputGroup } from "react-bootstrap";
import filterSvg from "../../../../public/svgs/filters.svg";
import showMoresvg from "../../../../public/svgs/showmore.svg";
import searchSvg from "../../../../public/svgs/searchSVG.svg";
import { useCoursesUniversity } from "@/store/courses-universities-context";
import { Filters } from "@/type/allcourses";
// import useAnimateSections from "@/hooks/ScrollAnimate";

const FiltersCheckBoxes = () => {
  // const animations = [
  //   {
  //     selector: ".jscheck-element",
  //     yOffset: 100,
  //     duration: 1.5,
  //     delay: 0.4,
  //   },
  // ];

  // useAnimateSections(animations);
  const [endNumberSpecialization, setEndNumberSpecialization] = useState(3);
  const [endNumunviversity, setendNumunviversity] = useState(3);
  const [endProgramNum, setendProgramNum] = useState(3);
  const [endNumskills, setendNumskills] = useState(3);
  const [filterExpand, setFilterExpand] = useState(false);
  const { filters, setFilters, filteredData } = useCoursesUniversity();

  const handleToggleFilter = (category: keyof Filters, value: string) => {
    // console.log("category", category, "value", value);
    setFilters({
      ...filters,
      paged: ["1"],
      [category]: filters[category].includes(value)
        ? filters[category].filter((item) => item !== value)
        : [...filters[category], value],
    });
  };

  // skills search
  const [searchQuery, setSearchQuery] = useState("");

  // filter data

  // Filter skills based on search input
  const filteredSkills =
    (filteredData?.data &&
      filteredData?.data?.filter_list.skill_cat &&
      filteredData?.data?.filter_list.skill_cat.filter((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase()),
      )) ||
    [];

  return (
    <div
      className={`filters ${
        filterExpand ? "expandedFilter" : ""
      } webkitscroller filters-all`}
    >
      <div
        className="d-flex align-items-center justify-content-between  jscheck-element"
        onClick={() => setFilterExpand((prev) => !prev)}
      >
        <span className="fs-20 fw-bold">Filters</span>
        <Image
          src={filterSvg}
          alt="Jaro Education"
          height={24}
          width={24}
          className="pointer img-fluid"
        />
      </div>
      <div className="hr-line  jscheck-element"></div>

      {filteredData.data && filteredData.data.filter_list.specialization && (
        <h6 className="mb-3 fs-16 fw-semibold	 jscheck-element">
          {filteredData.data.filter_list.specialization}
        </h6>
      )}

      {/* Specialization Filter */}
      {filteredData?.data?.filter_list.specialization_cat && (
        <>
          <div className="checkboxes-group">
            {filteredData?.data?.filter_list.specialization_cat
              .slice(0, endNumberSpecialization)
              .map((item, index) => (
                <Form.Group
                  key={index}
                  className="d-flex gap-2 align-items-center pointer checkboxes  jscheck-element"
                >
                  <Form.Check
                    id={item}
                    type="checkbox"
                    checked={filters.specialization.includes(item)}
                    onChange={() => handleToggleFilter("specialization", item)}
                  />
                  <Form.Label
                    htmlFor={`${item}`}
                    className="mb-0 pointer label-check"
                    dangerouslySetInnerHTML={{ __html: `${item}` }}
                  />
                </Form.Group>
              ))}
            <div
              className="pointer my-3 fs-14 d-flex align-items-center jscheck-element"
              onClick={() =>
                setEndNumberSpecialization(
                  endNumberSpecialization === 3
                    ? filteredData?.data?.filter_list.specialization_cat.length
                    : 3,
                )
              }
            >
              <span className="text-decoration-underline">
                {endNumberSpecialization === 3
                  ? `Show ${
                      filteredData?.data?.filter_list.specialization_cat
                        .length - 3
                    } More`
                  : "Show Less"}
              </span>
              <Image
                src={showMoresvg}
                alt="Jaro Education"
                height={28}
                width={28}
              />
            </div>
          </div>
          <div className="hr-line  jscheck-element"></div>
        </>
      )}
      {/* university Filter */}
      {filteredData.data && filteredData.data.filter_list.university && (
        <h6 className="mb-3 fs-16 fw-semibold	 jscheck-element">
          {filteredData.data.filter_list.university}
        </h6>
      )}
      {filteredData?.data?.filter_list.university_cat && (
        <>
          <div className="checkboxes-group ">
            {filteredData?.data?.filter_list.university_cat
              .slice(0, endNumunviversity)
              .map((item, index) => (
                <Form.Group
                  key={index}
                  className="d-flex gap-2 align-items-center pointer checkboxes  jscheck-element"
                >
                  <Form.Check
                    id={`${item}item`}
                    type="checkbox"
                    checked={filters.university.includes(item)}
                    onChange={() => handleToggleFilter("university", item)}
                  />
                  <Form.Label
                    htmlFor={`${item}`}
                    className="mb-0 pointer label-check"
                    dangerouslySetInnerHTML={{ __html: `${item}` }}
                  />
                </Form.Group>
              ))}
            <div
              className="pointer my-3 fs-14 d-flex align-items-center  jscheck-element"
              onClick={() =>
                setendNumunviversity(
                  endNumunviversity === 3
                    ? filteredData?.data?.filter_list.university_cat.length
                    : 3,
                )
              }
            >
              <span className="text-decoration-underline">
                {endNumunviversity === 3
                  ? `Show ${
                      filteredData?.data?.filter_list.university_cat.length - 3
                    } More`
                  : "Show Less"}
              </span>
              <Image
                src={showMoresvg}
                alt="Jaro Education"
                height={28}
                width={28}
              />
            </div>
          </div>
          <div className="hr-line jscheck-element"></div>
        </>
      )}

      {/* program_type Filter */}
      {filteredData.data && filteredData.data.filter_list.program_type && (
        <h6 className="mb-3 fs-16 fw-semibold jscheck-element">
          {filteredData.data.filter_list.program_type}
        </h6>
      )}
      {filteredData?.data?.filter_list.Program_cat && (
        <>
          <div className="checkboxes-group  jscheck-element">
            {filteredData?.data?.filter_list.Program_cat.slice(
              0,
              endProgramNum,
            ).map((item, index) => (
              <Form.Group
                key={index}
                className="d-flex gap-2 align-items-center pointer checkboxes  jscheck-element"
              >
                <Form.Check
                  id={`${item}item`}
                  type="checkbox"
                  checked={filters.programType.includes(item)}
                  onChange={() => handleToggleFilter("programType", item)}
                />
                <Form.Label
                  htmlFor={`${item}item`}
                  className="mb-0 pointer label-check"
                  dangerouslySetInnerHTML={{ __html: `${item}` }}
                ></Form.Label>
              </Form.Group>
            ))}
            <div
              className="pointer my-3 fs-14 d-flex align-items-center  jscheck-element"
              onClick={() =>
                setendProgramNum(
                  endProgramNum === 3
                    ? filteredData?.data?.filter_list.Program_cat.length
                    : 3,
                )
              }
            >
              <span className="text-decoration-underline">
                {endProgramNum === 3
                  ? `Show ${
                      filteredData?.data?.filter_list.Program_cat.length - 3
                    } More`
                  : "Show Less"}
              </span>
              <Image src={showMoresvg} alt="Show More" height={28} width={28} />
            </div>
          </div>
          <div className="hr-line  jscheck-element"></div>
        </>
      )}
      {/* duration Filter */}
      {filteredData.data && filteredData?.data.filter_list.duration && (
        <h6 className="mb-3 fs-16 fw-semibold  jscheck-element">
          {filteredData.data.filter_list.duration}
        </h6>
      )}
      {filteredData?.data?.filter_list.duration_cat && (
        <>
          {" "}
          <div className="checkboxes-group">
            {filteredData?.data?.filter_list.duration_cat
              .slice(0, endProgramNum)
              .map((item, index) => (
                <Form.Group
                  key={index}
                  className="d-flex gap-2 align-items-center pointer checkboxes  jscheck-element"
                >
                  <Form.Check
                    id={`${item}item`}
                    type="checkbox"
                    checked={filters.duration.includes(item)}
                    onChange={() => handleToggleFilter("duration", item)}
                  />
                  <Form.Label
                    htmlFor={`${item}item`}
                    className="mb-0 pointer label-check"
                    dangerouslySetInnerHTML={{ __html: `${item}` }}
                  ></Form.Label>
                </Form.Group>
              ))}
            <div
              className="pointer my-3 fs-14 d-flex align-items-center  jscheck-element"
              onClick={() =>
                setendProgramNum(
                  endProgramNum === 3
                    ? filteredData?.data?.filter_list.duration_cat.length
                    : 3,
                )
              }
            >
              <span className="text-decoration-underline">
                {endProgramNum === 3
                  ? `Show ${
                      filteredData?.data?.filter_list.duration_cat.length - 3
                    } More`
                  : "Show Less"}
              </span>
              <Image src={showMoresvg} alt="Show More" height={28} width={28} />
            </div>
          </div>{" "}
          <div className="hr-line  jscheck-element"></div>
        </>
      )}
      {/* admission Filter */}
      {filteredData.data && filteredData.data.filter_list.admission && (
        <h6 className="mb-3 fs-16 fw-semibold jscheck-element">
          {filteredData.data.filter_list.admission}
        </h6>
      )}
      {filteredData?.data?.filter_list.admission_cat && (
        <>
          <div className="checkboxes-group">
            {filteredData?.data?.filter_list.admission_cat.map(
              (item, index) => (
                <Form.Group
                  key={index}
                  className="d-flex gap-2 align-items-center pointer checkboxes  jscheck-element"
                >
                  <Form.Check
                    id={`${item}item`}
                    type="checkbox"
                    checked={filters.admission.includes(item)}
                    onChange={() => handleToggleFilter("admission", item)}
                  />
                  <Form.Label
                    htmlFor={`${item}item`}
                    className="mb-0 pointer label-check"
                    dangerouslySetInnerHTML={{ __html: `${item}` }}
                  ></Form.Label>
                </Form.Group>
              ),
            )}
          </div>
          <div className="hr-line  jscheck-element"></div>
        </>
      )}

      {filteredData.data && filteredData.data.filter_list.skills && (
        <h6 className="mb-3 fs-16 fw-semibold jscheck-element">
          {filteredData.data.filter_list.skills}
        </h6>
      )}

      {/* skills Filter */}
      {filteredSkills && filteredSkills.length > 0 && (
        <div className="checkboxes-group ">
          <InputGroup className="mb-3 border-input  jscheck-element">
            <Form.Control
              placeholder={`Search Skills (${filteredSkills.length})`}
              aria-describedby="search-addon"
              className="border-0 bg-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <InputGroup.Text
              id="search-addon"
              className="border-0 bg-transparent"
            >
              <Image
                src={searchSvg}
                alt="Jaro Education"
                height={16}
                width={16}
                className="flexnone blackfilter pointer"
              />
            </InputGroup.Text>
          </InputGroup>

          {filteredSkills.slice(0, endNumskills).map((item, index) => (
            <Form.Group
              key={index}
              className="d-flex gap-2 align-items-center pointer checkboxes  jscheck-element"
            >
              <Form.Check
                id={item}
                type="checkbox"
                checked={filters.skills.includes(item)}
                onChange={() => handleToggleFilter("skills", item)}
              />
              <Form.Label
                htmlFor={item}
                className="mb-0 pointer label-check"
                dangerouslySetInnerHTML={{ __html: `${item}` }}
              ></Form.Label>
            </Form.Group>
          ))}

          {filteredSkills.length > 3 && (
            <div
              className="pointer my-3 fs-14 d-flex align-items-center  jscheck-element"
              onClick={() =>
                setendNumskills(endNumskills === 3 ? filteredSkills.length : 3)
              }
            >
              <span className="text-decoration-underline">
                {endNumskills === 3
                  ? `Show ${filteredSkills.length - 3} More`
                  : "Show Less"}
              </span>
              <Image
                src={showMoresvg}
                alt="Jaro Education"
                height={28}
                width={28}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FiltersCheckBoxes;
