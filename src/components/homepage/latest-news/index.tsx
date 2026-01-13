import React from "react";
import { Container } from "react-bootstrap";
import LatestNewsSwiper from "./latestNewsSwiper";
import styles from "../latest-news/latestnews.module.scss";
import { LatestNewsProps } from "@/type/interface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const LatestNews: React.FC<LatestNewsProps> = ({ heading, news_posts }) => {
  const animations = [
    {
      selector: ".jslatest-element",
      yOffset: 100,
      duration: 1.2,
      delay: 0.2,
    },
    {
      selector: ".latest-element",
      yOffset: 120,
      duration: 1.5,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);
  return (
    <section className={`${styles.latest_news} secPad`}>
      <Container>
        <h5
          className="ft_64 fw-semibold raleway-ff mb-4 pb-md-3 "
          dangerouslySetInnerHTML={{ __html: `${heading}` }}
        ></h5>
        <div className="">
          <LatestNewsSwiper newsData={news_posts} />
        </div>
      </Container>
    </section>
  );
};

export default LatestNews;
