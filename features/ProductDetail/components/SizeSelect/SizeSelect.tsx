"use client";

import { useState } from "react";
import { OptionRowLabel } from "../option-row-label.styles";
import { Radiogroup, Root, SizeButton } from "./SizeSelect.styles";

const SIZES = ["P", "M", "G", "GG"] as const;

export function SizeSelect() {
  const [selected, setSelected] = useState<(typeof SIZES)[number]>("M");

  return (
    <Root>
      <OptionRowLabel component="span">Tamanho</OptionRowLabel>
      <Radiogroup role="radiogroup" aria-label="Tamanho">
        {SIZES.map((size) => {
          const isSelected = selected === size;
          return (
            <SizeButton
              key={size}
              component="button"
              type="button"
              role="radio"
              aria-checked={isSelected}
              $selected={isSelected}
              onClick={() => setSelected(size)}
            >
              {size}
            </SizeButton>
          );
        })}
      </Radiogroup>
    </Root>
  );
}
