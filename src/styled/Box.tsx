import styled, { css } from "styled-components";
//STYLED SYSTEM!!!!
//importo tutte le proprietà che voglio usare
import { space, color, typography, flexbox, border, grid, background, layout, shadow, position, compose } from "styled-system"
import type { BoxProps } from "../components/type";

//passa funzione compose con i vari parametri imporrtati:
//COMPOSE
const Box = styled(`div`)<BoxProps>(
    compose(space, color, typography, flexbox, border, grid, background, layout, shadow, position, compose),
    css({
    "@media screen and (max-width: 578px)": {
      "&.form-container": {
        width: "300px",
        maxWidth: "100%",
        padding: "24px 16px",
        margin: "0 auto",
      },
    },
  })
)

export default Box;