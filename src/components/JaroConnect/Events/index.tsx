import React from "react";
import styles from "./EventsCard.module.scss";
import Image from "next/image";
import { EventsCardProps } from "@/type/jaro-connect";
import { Container } from "react-bootstrap";
import Link from "next/link";

const EventsCard: React.FC<EventsCardProps> = ({ eventlist, heading }) => {
  return (
    <section className="jar-spacing-60">
      <Container>
        <h2
          className={`mb-3 raleway-ff jar-font-sbold ${styles["jar-event-heading"]}`}
        >
          {heading}
        </h2>
        <div className={styles.eventsWrapper}>
          {/* Left Single Card */}
          <div className={`${styles.largeCard}`}>
            <div className={styles.largeCard__image}>
              <Image
                className={`${styles["jar-featured_image"]} ${styles["jar-featured_image-lg"]}`}
                height={299}
                width={626}
                src={eventlist[0].featured_image}
                alt={eventlist[0].title}
              />
              <div className={styles["jar-event-tag"]}>
                <div className={styles["jar-event-tag__text"]}>
                  Upcoming event
                </div>
              </div>
            </div>
            <div className={`${styles.largeCard__content} pt-3 `}>
              <h2
                className={`${styles.largeCard__heading} raleway-ff mb-md-2`}
                dangerouslySetInnerHTML={{ __html: `${eventlist[0].title}` }}
              ></h2>
              {/* <p>{eventlist[0].date}</p> */}
              <Link
                className={`fs-16 ${styles["jaro-readlink"]}`}
                href={`${eventlist[0].continueread_url}`}
              >
                {eventlist[0].continueread}
                <svg
                  width={26}
                  height={16}
                  viewBox="0 0 29 19"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 9.79687L27 9.79687M27 9.79687L21.3387 17.7969M27 9.79687L21.3387 1.79687"
                    stroke="#000000"
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Three Cards */}
          <div className={styles.smallCards}>
            {eventlist.slice(1).map((event, index) => (
              <div key={index} className={styles.smallCard}>
                <Image
                  className={styles["jar-featured_image"]}
                  height={137}
                  width={196}
                  src={event.featured_image}
                  alt={event.title}
                />
                <div className={styles.smallCard__content}>
                  <h4
                    className="fs-24"
                    dangerouslySetInnerHTML={{ __html: `${event.title}` }}
                  ></h4>
                  <Link
                    className={`fs-16 ${styles["jaro-readlink"]} mt-md-2`}
                    href={`${event.continueread_url}`}
                  >
                    {event.continueread}
                    <svg
                      width={26}
                      height={16}
                      viewBox="0 0 29 19"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 9.79687L27 9.79687M27 9.79687L21.3387 17.7969M27 9.79687L21.3387 1.79687"
                        stroke="#000000"
                        strokeWidth="2"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default EventsCard;
