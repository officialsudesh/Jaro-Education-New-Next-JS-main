import React from "react";
import Link from "next/link";
import { Career } from "@/type/career";
interface CareerListProps {
  careers: Career[];
}

const CareerList: React.FC<CareerListProps> = ({ careers = [] }) => {
  return (
    <div>
      <ul>
        {careers.length > 0 ? (
          careers.map((career, index) => (
            <li key={index}>
              <Link href={`/careers/${career.slug}`}>
                <h2>{career.title}</h2>
              </Link>
              <p>{career.location} - {career.type}</p>
            </li>
          ))
        ) : (
          <p>No careers available</p>
        )}
      </ul>
    </div>
  );
};

export default CareerList;
