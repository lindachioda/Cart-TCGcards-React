//gestisce flexbox e allineamenti degli elementi
import {space, layout, border, flexbox, color, compose, position} from "styled-system";
import { css } from "@styled-system/css";
import styled from "styled-components";
import type { StackProps, StackWrapperProps } from "../components/type";

const StackWrapper = styled("div")<StackWrapperProps>(
  ({
    spacing,
    align,
    justify,
    direction,
  }) =>
    css({
      display: "flex",
      alignItems: align,
      justifyContent: justify,
      flexDirection: direction,
      gap: spacing,

      "@media screen and (max-width: 768px)": {
        "&.cart-layout": {
              flexDirection: "column",
                   },
           },
      "@media screen and (max-width: 578px)": {
        "&.form-row": {
          flexDirection: "column",
          alignItems: "stretch",
          gap: "16px",
                },
          },
    }),
  compose(flexbox, border, layout, color, space, position)
)


//COMPONENTE:
const Stack = ({ align, justify, spacing, direction = "row", children, ...rest}:StackProps) => {


  return (
    <StackWrapper
      {...rest}
      spacing={spacing}
      align={align}
      justify={justify}
      direction={direction}
    >
      {children}
    </StackWrapper>
  );
}

export default Stack;