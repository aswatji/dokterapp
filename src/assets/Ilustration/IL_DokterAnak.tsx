import * as React from "react";
import Svg, { Circle, G, Mask, SvgProps } from "react-native-svg";
const SvgComponent = (props: SvgProps) => (
  <Svg width={2} height={46} fill="none" {...props}>
    <Mask
      id="a"
      width={46}
      height={46}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <Circle cx={23} cy={23} r={23} fill="#0BCAD4" />
    </Mask>
    <G mask="url(#a)">
      <Circle cx={23} cy={23} r={23} fill="#0BCAD4" />
    </G>
  </Svg>
);
export default SvgComponent;
