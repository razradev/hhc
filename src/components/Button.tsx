import { ParentProps } from "solid-js";

interface Props extends ParentProps {
  type?: "primary" | "invert" | "container" | "text";
}

export default function Button(props: Props) {
  let className;
  switch (props.type) {
    case "primary":
      className = "b-primary";
      break;
    case "invert":
      className = "b-invert";
      break;
    case "container":
      className = "b-container";
      break;
    default:
      className = "b-text";
      break;
  }

  return <button class={className}>{props.children}</button>;
}
