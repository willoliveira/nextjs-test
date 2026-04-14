import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Button, { ButtonProps } from "@mui/material/Button";

export const Root = styled(Box)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
`;

export const Radiogroup = styled(Box)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
`;

export const SizeButton = styled(Button)<ButtonProps & { $selected: boolean }>`
  border: none;
  background: none;
  cursor: pointer;
  padding: 0;
  margin: 0;
  font: inherit;
  color: #333333;
  font-size: 15px;
  font-weight: ${({ $selected }) => ($selected ? 700 : 400)};
  text-decoration: none;

  width: 36px;
  min-width: 36px;
  height: 36px;

  &:hover {
    opacity: 0.8;
  }
`;
