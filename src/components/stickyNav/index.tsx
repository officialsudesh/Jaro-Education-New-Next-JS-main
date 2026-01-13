import React, { useEffect, useRef } from "react";
import { Container } from "react-bootstrap";
import styles from "./StickyNav.module.scss";
import useStickyNav from "@/hooks/useStickyNav";

interface StickyNavProps {
  navItems: { id: string; stickytitle: string }[];
  isSticky: boolean;
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const StickyNav: React.FC<StickyNavProps> = ({ navItems }) => {
  const { bannerRef, isSticky, activeSection, scrollToSection } =
    useStickyNav(navItems);

  const itemRefs = useRef<{ [key: string]: HTMLLIElement | null }>({});

  useEffect(() => {
    const activeItem = itemRefs.current[activeSection];
    if (activeItem) {
      activeItem.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeSection]);

  return (
    <nav
      ref={bannerRef}
      className={`pt-lg-5 pt-3 ${styles.stickyNav} ${
        isSticky ? styles.sticky : ""
      }`}
    >
      <Container>
        <ul>
          {navItems.map((item) => (
            <li
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              className={activeSection === item.id ? styles.active : ""}
              onClick={() => scrollToSection(item.id)}
            >
              {item.stickytitle}
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
};

export default StickyNav;
