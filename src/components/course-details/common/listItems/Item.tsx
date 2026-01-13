import React from "react";
import styles from "./list-items.module.scss";

interface ListItemProps {
  item: string;
}

const ListItem: React.FC<ListItemProps> = ({ item }) => {
  return <li className={styles["jar-block-list__item"]}>{item}</li>;
};

export default ListItem;
