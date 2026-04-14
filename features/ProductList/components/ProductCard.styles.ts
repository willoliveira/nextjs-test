import styled from "@emotion/styled";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export const ProductCardContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  gap: 12px;

  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
`;

export const Title = styled(Typography)`
  text-align: left;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  text-overflow: ellipsis;
`;

export const Description = styled(Typography)`
  text-align: left;
  font-size: 14px;
  color: #666;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  text-overflow: ellipsis;
`;

export const ProductCardImageContainer = styled(Box)`
  height: 200px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
