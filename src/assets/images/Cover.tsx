import * as React from "react";
import Svg, { G, Mask, Path, SvgProps } from "react-native-svg";
const SvgComponent = (props: SvgProps) => (
  <Svg width={360} height={240} fill="none" {...props}>
    <Mask
      id="a"
      width={360}
      height={240}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <Path fill="#C4C4C4" d="M0 0h360v240H0z" />
    </Mask>
    <G mask="url(#a)">
      <Path d="M-7-139.714h374v638.857H-7z" />
    </G>
  </Svg>
);
export default SvgComponent;
