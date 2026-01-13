import { sectionTitle } from "@/type/interface";
import React from "react";
import styles from "./common-heading.module.scss";
import Link from "next/link";
interface ExtendedSectionProps extends sectionTitle {
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  cta_text_one?: string;
  cta_url_one?: string;
  cta_text?: string;
  cta_url?: string;
  size?: "large" | "medium" | "small";
  margin?: "auto";
}

const SectionTitle = ({ titletext }: sectionTitle) => {
  return (
    <h3
      className="text-center cmn_title raleway-ff"
      dangerouslySetInnerHTML={{ __html: `${titletext}` }}
    ></h3>
  );
};

export const SubSectionTitle = ({
  titletext,
  description,
  cta_text,
  cta_url,
  cta_text_one,
  cta_url_one,
  size,
  margin,
}: ExtendedSectionProps) => {
  return (
    <>
      <h2
        className={`${styles.headinghightlight} raleway-ff fw-semibold ${
          size === "large" ? "ft_64" : "fs-40"
        }`}
        dangerouslySetInnerHTML={{ __html: `${titletext}` }}
      ></h2>
      {description && (
        <p
          className={`mt-2 fs-20 ${
            size === "large" ? "text-white" : "jar-clr-gray53 jar-height170"
          }`}
          dangerouslySetInnerHTML={{ __html: description }}
        ></p>
      )}
      <div>
        {cta_text && cta_url && (
          <Link
            href={cta_url}
            className={`btnBlueOrg mt-3 md-mt-4 jar-btn-lg ${
              margin === "auto" ? "mx-auto" : "me-auto"
            }`}
          >
            <span className="labelUp">{cta_text}</span>
            <span className="labelUp"> {cta_text}</span>
          </Link>
        )}
        <div>
            {size === "small" ? 
            <>
              {cta_text_one && cta_url_one && (
              <Link
                href={cta_url_one}
                className={`btnBlueOrg mt-3 md-mt-4 jar-btn-lg ${
                  margin === "auto" ? "mx-auto" : "me-auto"
                }`}
              >
                <span className="labelUp">{cta_text_one}</span>
                <span className="labelUp"> {cta_text_one}</span>
              </Link>
            )}
            </> 
            : ""}
          </div>
      </div>
    </>
  );
};

export default SectionTitle;
