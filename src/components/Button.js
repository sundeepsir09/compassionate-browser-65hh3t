import style from "./Button.module.css";

const Button = ({ onClick, val, tenure }) => {
  return (
    <button
      className={`${style.tenure} ${val === tenure ? style.selected : ""}`}
      onClick={onClick}
    >
      {val}{" "}
    </button>
  );
};
export default Button;
