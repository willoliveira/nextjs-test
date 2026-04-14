"use client";

import { useState } from "react";
import { OptionRowLabel } from "../option-row-label.styles";
import {
  ControlGroup,
  Root,
  StepButton,
  ValueBox,
  ValueText,
} from "./QuantitySelect.styles";

export function QuantitySelect() {
  const [quantity, setQuantity] = useState(1);

  function decrement() {
    setQuantity((q) => Math.max(1, q - 1));
  }

  function increment() {
    setQuantity((q) => q + 1);
  }

  return (
    <Root>
      <OptionRowLabel component="span">Quantidade</OptionRowLabel>
      <ControlGroup>
        <StepButton
          component="button"
          type="button"
          aria-label="Diminuir quantidade"
          onClick={decrement}
        >
          —
        </StepButton>
        <ValueBox>
          <ValueText component="span">{quantity}</ValueText>
        </ValueBox>
        <StepButton
          component="button"
          type="button"
          aria-label="Aumentar quantidade"
          onClick={increment}
        >
          +
        </StepButton>
      </ControlGroup>
    </Root>
  );
}
