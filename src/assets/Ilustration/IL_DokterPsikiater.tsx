import * as React from "react";
import Svg, {
  Circle,
  Ellipse,
  G,
  Mask,
  Path,
  SvgProps,
} from "react-native-svg";
const SvgComponent = (props: SvgProps) => (
  <Svg width={46} height={46} fill="none" {...props}>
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
      <Ellipse cx={23} cy={35.5} fill="#0AA8B0" rx={9} ry={2.5} />
      <Path
        fill="#E06379"
        d="M21.715 12.353a8.034 8.034 0 1 0-11.362 11.362L11.638 25 23 36.362l.834-12.613L23 13.638l-1.285-1.285Z"
      />
      <Path
        fill="#C63C50"
        d="M35.647 12.353a8.034 8.034 0 0 0-11.362 0L23 13.638v22.724L34.362 25l1.285-1.285a8.034 8.034 0 0 0 0-11.362Z"
      />
      <Path
        fill="#F6DCCD"
        d="M19.792 23.578A3.235 3.235 0 0 0 23 28.966l.768-4.231L23 20.37l-3.208 3.208Z"
      />
      <Path
        fill="#F1CBBC"
        d="M32.816 15.128a3.234 3.234 0 0 0-4.574 0L23 20.37v8.596c.5-.148.971-.42 1.366-.814l8.45-8.45a3.234 3.234 0 0 0 0-4.574Z"
      />
      <Path
        fill="#EEBCA8"
        d="M21.73 21.64 23 22.91l.66-1.27-.66-1.27-1.27 1.27Z"
      />
      <Path
        fill="#E9A48C"
        d="m30.878 21.64-4.574-4.574L23 20.37v2.54l3.304 3.304 4.574-4.574Z"
      />
    </G>
  </Svg>
);
export default SvgComponent;
