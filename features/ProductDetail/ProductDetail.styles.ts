import styled from "@emotion/styled";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

export const ProductDetailCard = styled(Card)`
  background-color: #ffffff;
  padding: 16px;
  border-radius: 10px;
  padding-bottom: 16px;
  display: flex;
  flex-direction: row;
  gap: 16px;
`;

export const DetailImageWrapper = styled(Box)`
  display: flex;
  align-items: center;
`;

export const DetailImage = styled("img")`
  width: 470px;
  height: 100%;
  object-fit: contain;
`;

export const DetailContent = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const DetailTitleRow = styled(Box)`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

export const DetailTitle = styled(Typography)`
  font-weight: bold;
  text-transform: capitalize;
`;

export const DetailDivider = styled("hr")`
  border: 1px solid #e0e0e0;
  width: 100%;
  margin: 0;
`;

export const DetailOptions = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const DetailMetaRow = styled(Box)`
  display: flex;
  flex-direction: row;
  gap: 8px;
`;
