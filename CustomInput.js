import React from "react";

const CustomInput = (props) => {
  const { type, label, i_id, i_class, name, val, onChng, onBlr ,style} = props;
  return (
    
    <div className="form-floating mt-3">
        <label htmlFor={label}>{label}</label>
      <input
        type={type}
        className={`form-control ${i_class}`}
        id={i_id}
        placeholder={label}
        value={val}
        onChange={onChng}
        style={style}
        onBlur={onBlr}
      />
    
    </div>
  );
};

export default CustomInput;
