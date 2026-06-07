import React from "react";
import style from "./Section.module.css";

const Section = ({ label, type = "text", style, val, onChange, min, max }) => {
  return (
    <div style={style}>
      <label style={style} htmlfor={label}>
        {label} {val}
      </label>
      <input
        id={label}
        type={type}
        value={val}
        onChange={onChange}
        min={min}
        max={max}
      />
    </div>
  );
};
export default Section;
