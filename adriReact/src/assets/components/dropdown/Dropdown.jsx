import React from "react";

const DropDown = () => {
  return (
    <div className="dropdown mt-3">
      <button
        className="btn btn-secondary dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        Dropdown button
      </button>
      <ul className="dropdown-menu">
        <li>
          <a className="dropdown-item" href="#">
            holi
          </a>
        </li>
        <li>
          <a className="dropdown-item" href="#">
            hello
          </a>
        </li>
        <li>
          <a className="dropdown-item" href="#">
            bonjour
          </a>
        </li>
      </ul>
    </div>
  );
};

export default DropDown
