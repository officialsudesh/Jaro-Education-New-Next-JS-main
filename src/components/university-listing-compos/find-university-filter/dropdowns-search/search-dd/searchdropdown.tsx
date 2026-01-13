import React, {useState, useEffect, useRef} from "react";
import styles from "../searchdd.module.scss";
import Image from "next/image";
import ddArrow from "../../../../../../public/svgs//dd-icon.svg";
import {string} from "yup";
// import { customSearchProps } from "@/type/interface";

export interface customSearchProps {
  placetext: string;
  options: optionsarr[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

interface optionsarr {
  name: string;
  slug: string;
}

function CustomDropdown({
  placetext,
  options,
  selectedValue,
  onSelect,
}: customSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string>(selectedValue || placetext);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleSelect = (option: string) => {
    setSelected(option);
    setIsOpen(false);
    onSelect(option);
    setIsOpen((prev) => !prev);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          const next = prev + 1 < options.length ? prev + 1 : 0;
          scrollToItem(next);
          return next;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          const next = prev - 1 >= 0 ? prev - 1 : options.length - 1;
          scrollToItem(next);
          return next;
        });
      } else if (e.key === "Enter" && highlightedIndex >= 0) {
        e.preventDefault();
        handleSelect(options[highlightedIndex].name);
        setHighlightedIndex(-1);
      } else if (e.key === "Escape") {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, highlightedIndex, options]);

  // Auto scroll to highlighted item
  const scrollToItem = (index: number) => {
    if (listRef.current) {
      const el = listRef.current.children[index] as HTMLElement;
      if (el) {
        el.scrollIntoView({behavior: "smooth", block: "nearest"});
      }
    }
  };
  // console.log(
  //   options,
  //   "optionsoptionsoptionsoptionsoptionsoptionsoptionsoptionsoptionsoptionsoptionsoptions"
  // );
  return (
    <div
      ref={dropdownRef}
      className={`position-relative ${styles.custom_dd} w-100`}
      onClick={toggleDropdown}
      tabIndex={0}>
      <div className="w-100 p-0 m-0 d-flex justify-content-between align-items-center webkitscroller">
        <span dangerouslySetInnerHTML={{__html: `${selected}`}} />
        <Image src={ddArrow} height={22} width={22} alt="dropdown icon" />
      </div>

      {isOpen && (
        <ul
          ref={listRef}
          className={`position-absolute bg-white w-100 ${styles.dd_ul} webkitscroller`}
          style={{maxHeight: "200px", overflowY: "auto"}}>
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => {
                handleSelect(option.slug);
              }}
              className={`py-md-3 pointer border-bottom last:border-bottom-0 ${
                highlightedIndex === index ? "bg-light" : ""
              }`}
              dangerouslySetInnerHTML={{__html: `${option.name}`}}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default CustomDropdown;
