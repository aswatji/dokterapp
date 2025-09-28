import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
const SvgComponent = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      fill="#F8B459"
      d="m12 16.067 4.947 3.6-1.894-5.814L20 10.333h-6.067l-1.933-6-1.933 6H4l4.947 3.52-1.894 5.814 4.947-3.6Z"
    />
  </Svg>
);
export default SvgComponent;
