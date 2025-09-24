import React from "react";

const ShouldRender = ({ if: condition, children }) => <>{condition ? children : null}</>;

export default ShouldRender;
