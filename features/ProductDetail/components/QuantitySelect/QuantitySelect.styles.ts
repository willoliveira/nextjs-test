import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography, { TypographyProps } from "@mui/material/Typography";
import Button, { ButtonProps } from "@mui/material/Button";

export const Root = styled(Box)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
`;

export const ControlGroup = styled(Box)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;

export const StepButton = styled(Button)<ButtonProps>`
  border: none;
  background: none;
  cursor: pointer;
  padding: 0;
  margin: 0;
  font: inherit;
  color: #333333;
  font-size: 18px;

  width: 36px;
  min-width: 36px;
  height: 36px;

  &:hover {
    opacity: 0.7;
  }
`;

export const ValueBox = styled(Box)`
  min-width: 40px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e0e0e0;
  background-color: #f5f5f5;
  box-sizing: border-box;
`;

export const ValueText = styled(Typography)<TypographyProps>`
  font-weight: 700;
  font-size: 15px;
`;
