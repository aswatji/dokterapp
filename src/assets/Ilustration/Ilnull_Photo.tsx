import * as React from "react";
import Svg, { Circle, G, Mask, SvgProps } from "react-native-svg";
const SvgComponent = (props: SvgProps) => (
  <Svg width={110} height={110} fill="none" {...props}>
    <Mask
      id="a"
      width={110}
      height={110}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <Circle cx={55} cy={55} r={55} fill="#7D8797" />
    </Mask>
    <G mask="url(#a)">
      <Circle cx={55} cy={55} r={55} fill="#7D8797" />
      <Circle cx={55} cy={35} r={20} fill="#C3CAD6" />
      <Circle cx={54.5} cy={105.5} r={43.5} fill="#C3CAD6" />
    </G>
  </Svg>
);
export default SvgComponent;
