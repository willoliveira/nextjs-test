import styled from "@emotion/styled";
import Box from "@mui/material/Box";

export const MainLayoutContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f5f5f5;
`;

export const MainLayoutContent = styled(Box)`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 16px 0;
`;
