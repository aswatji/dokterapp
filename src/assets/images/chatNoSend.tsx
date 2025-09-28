import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
const SvgComponent = (props: SvgProps) => (
  <Svg width={34} height={34} fill="none" {...props}>
    <Path
      fill="#B1B7C2"
      fillRule="evenodd"
      d="M7.67 22.217 3.18 16.848l21.864-6.597L14.75 30.636l-4.507-5.356 10.205-11.174-12.776 8.11ZM6.66 17.884l7.822-2.36-6.403 4.067-1.42-1.707Zm11.35 1.859-3.683 7.294-1.427-1.7 5.11-5.594Z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgComponent;
