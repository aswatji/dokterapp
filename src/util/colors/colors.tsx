export const MainColors = {
  green1: "#0BCAD4",
  green2: "#EDFCFD",
  dark1: "#112340",
  dark2: "#495A75",
  grey1: "#7d8797",
  grey2: "#E9E9E9",
  grey3: "#EDEEF0",
  grey4: "#B1B7C2",
  blue1: "#0066CB",
  black1: " #000000",
  black2: "rgba(0,0,0,0.5)",
  red1: "#E06379",
};

export const colors = {
  primary: MainColors.green1,
  secondary: MainColors.dark1,
  terti: MainColors.blue1,
  white: "#ffff",
  black: "#0000",
  text: {
    primary: MainColors.dark1,
    secondary: MainColors.grey1,
  },
  button: {
    primary: {
      background: MainColors.green1,
      text: "#ffff",
    },
    secondary: {
      background: "#ffff",
      text: MainColors.dark1,
    },
    disable: {
      background: MainColors.grey3,
      text: MainColors.grey4,
    },
  },
  border: MainColors.grey2,
  cardLight: MainColors.green2,
  loadingBackground: MainColors.black2,
  error: MainColors.red1,
};
