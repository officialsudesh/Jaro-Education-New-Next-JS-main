// import { useState, useEffect, useRef } from "react";

// interface NavItem {
//   id: string;
//   stickytitle: string;
// }

// const useStickyNav = (navItems: NavItem[]) => {
//   const [isSticky, setIsSticky] = useState(false);
//   const [activeSection, setActiveSection] = useState("");
//   const bannerRef = useRef<HTMLElement | null>(null);

//   const handleScroll = () => {
//     if (bannerRef.current) {
//       const bannerBottom = bannerRef.current.getBoundingClientRect().bottom;
//       setIsSticky(bannerBottom <= 0);
//     }

//     let currentSection = "";
//     navItems.forEach((item) => {
//       const section = document.getElementById(item.id);
//       if (section) {
//         const sectionTop = section.offsetTop - 200;
//         if (window.scrollY >= sectionTop) {
//           currentSection = item.id;
//         }
//       }
//     });

//     setActiveSection(currentSection);
//   };

//   const scrollToSection = (id: string) => {
//     const section = document.getElementById(id);
//     if (section) {
//       window.scrollTo({ top: section.offsetTop - 180, behavior: "smooth" });
//     }
//   };

//   useEffect(() => {
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return { bannerRef, isSticky, activeSection, scrollToSection };
// };

// export default useStickyNav;



import { useState, useEffect, useRef } from "react";

interface NavItem {
  id: string;
  stickytitle: string;
}

const useStickyNav = (navItems: NavItem[]) => {
  const [isSticky, setIsSticky] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const bannerRef = useRef<HTMLElement | null>(null);

  const handleScroll = () => {
    // Handle stickiness
    if (bannerRef.current) {
      const bannerBottom = bannerRef.current.getBoundingClientRect().bottom;
      setIsSticky(bannerBottom <= 0);
    }

    // Determine active section
    let currentSection = "";
    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) {
        const sectionTop = section.offsetTop - 260;
        if (window.scrollY >= sectionTop) {
          currentSection = item.id;
        }
      }
    });

    setActiveSection(currentSection);
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 220,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run on mount to set initial active section
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  return { bannerRef, isSticky, activeSection, scrollToSection };
};

export default useStickyNav;


