"use client";

import {
  DetailContent,
  DetailDivider,
  DetailImage,
  DetailImageWrapper,
  DetailMetaRow,
  DetailOptions,
  DetailTitle,
  DetailTitleRow,
  ProductDetailCard,
} from "./ProductDetail.styles";
import { useParams } from "next/navigation";
import { useProductDetail } from "./hooks/useProductDetail/useProductDetail";
import Typography from "@mui/material/Typography";
import { formatCurrency } from "@/utils/Formatter";
import { ColorSelect } from "./components/ColorSelect/ColorSelect";
import { QuantitySelect } from "./components/QuantitySelect/QuantitySelect";
import { SizeSelect } from "./components/SizeSelect/SizeSelect";

export function ProductDetail() {
  const { id } = useParams();
  const { data } = useProductDetail(id as string);

  return (
    <ProductDetailCard>
      <DetailImageWrapper>
        <DetailImage src={data?.image} alt={data?.title ?? ""} />
      </DetailImageWrapper>
      <DetailContent>
        <DetailTitleRow>
          <DetailTitle variant="h6">{data?.title}</DetailTitle>
          <Typography variant="body1"> - </Typography>
          <Typography variant="body1">{data?.id}</Typography>
        </DetailTitleRow>
        <Typography variant="body1">{data?.description}</Typography>

        <Typography variant="h6">{formatCurrency(data?.price ?? 0)}</Typography>

        <DetailDivider />

        <DetailOptions>
          <ColorSelect />
          <SizeSelect />
          <QuantitySelect />
        </DetailOptions>

        <DetailDivider />

        <DetailMetaRow>
          <Typography variant="body1">Categoria:</Typography>
          <Typography variant="body1">{data?.category}</Typography>
        </DetailMetaRow>

        <DetailDivider />

        <DetailMetaRow>
          <Typography variant="body1">Avaliação:</Typography>
          <Typography variant="body1">{data?.rating.rate}</Typography>
        </DetailMetaRow>
      </DetailContent>
    </ProductDetailCard>
  );
}
