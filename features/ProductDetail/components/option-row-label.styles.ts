import styled from "@emotion/styled";
import Typography, { TypographyProps } from "@mui/material/Typography";

export const OptionRowLabel = styled(Typography)<TypographyProps>`
  color: #757575;
  font-weight: 600;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  min-width: 108px;
  flex-shrink: 0;
`;
