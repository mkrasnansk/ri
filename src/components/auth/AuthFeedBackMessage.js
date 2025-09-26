import React from "react";
import { BsCheckCircleFill, BsExclamationCircleFill } from "react-icons/bs";
import ShouldRender from "./ShouldRender";

const AuthFeedbackMessage = ({ message, icon = true, type = "error" }) => {
  const isError = type === "error";

  return (
    <ShouldRender if={message}>
      <div
        className={`flex w-full items-center justify-center gap-2  p-3 text-center text-white`}
      >
        <ShouldRender if={icon && isError}>
          <BsExclamationCircleFill size={21} className="text-white" />
        </ShouldRender>

        <ShouldRender if={icon && !isError}>
          <BsCheckCircleFill size={21} className="text-white" />
        </ShouldRender>

        <p>{message}</p>
      </div>
    </ShouldRender>
  );
};

export default AuthFeedbackMessage;
