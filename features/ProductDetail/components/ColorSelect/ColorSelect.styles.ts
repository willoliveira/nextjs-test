import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

export const Root = styled(Box)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
`;

export const SwatchList = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Swatch = styled(Box)`
  width: 28px;
  height: 28px;
  border: 1px solid #000000;
  background-color: #ffffff;
  box-sizing: border-box;
`;
