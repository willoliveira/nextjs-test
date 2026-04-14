"use client";

import { OptionRowLabel } from "../option-row-label.styles";
import { Root, Swatch, SwatchList } from "./ColorSelect.styles";

export function ColorSelect() {
  return (
    <Root>
      <OptionRowLabel component="span">Cor</OptionRowLabel>
      <SwatchList role="listbox" aria-label="Cor">
        <Swatch aria-selected="true" />
      </SwatchList>
    </Root>
  );
}
