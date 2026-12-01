import styled from "styled-components";
//STYLED SYSTEM!!!!
//VARIANT funzione
import { space, layout, background, border, position, compose, variant } from "styled-system"
import type { ContainerProps } from "../components/type";

//passa funzione variant con i vari parametri imporrtati:
const Container = styled(`div`)<ContainerProps>(
    variant({
    prop: "size",
    variants: {
      fullwidth: {
        maxWidth: "100%",
        width: "100%",
      },
      xl: {
        maxWidth: "1140px",
        width: "calc(100% - 48px)",
      },
      md: {
        maxWidth: "768px",
        width: "calc(100% - 24px)",
      },
      sm: {
        maxWidth: "568px",
        width: "calc(100% - 12px)",
      },
      xs: {
        maxWidth: "440px",
        width: "calc(100% - 6px)",
      },
    },
  }),
  compose(space, layout, background, border, position),

{
  marginLeft: "auto !important",
  marginRight: "auto !important",
})
export default Container;