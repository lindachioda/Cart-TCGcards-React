import { space, layout, typography, color, border, shadow, position, compose, variant, type SpaceProps } from "styled-system";
import { css } from "@styled-system/css";
import styled from "styled-components";
import type { ButtonProps, ButtonStyleProps } from "../components/type";

//collega theme
//componente varianti di bottoni
const StyledButton = styled("button")<ButtonStyleProps & ButtonProps>(
  variant({
    prop: "size",
    variants: {
      sm: {
        height: "24px",
        borderRadius: "18px",
        paddingX: "10px",
        fontSize: "12px",
      },
      md: {
        height: "36px",
        borderRadius: "22px",
        paddingX: "14px",
        fontSize: "14px",
      },
      lg: {
        height: "48px",
        borderRadius: "26px",
        paddingX: "14px",
        fontSize: "28px",
      },
      xl: {
        height: "64px",
        borderRadius: "30px",
        paddingX: "22px",
        fontSize: "36px",
        fontWeight: 500,
      },
    },
  }),


  variant({
    variants: {
      contained: {
        background: "#ffcc00",
        color: "white",
        border: "none",
        "&:hover": {
          background: "#d4ff00",
        },
      },
      outlined: {
        background: "transparent",
        color: "#ffcc00", 
        border: "1.2px solid",
        borderColor: "#ffcc00",
        "&:hover": {
          color: "#d4ff00",
          borderColor: "#d4ff00",
          "& svg > *": {
            fill: "#d4ff00",
          },
        },
      },
      text: {
        background: "transparent",
        color: "#ffcc00",
        border: "none",
        "&:hover": {
          color: "#d4ff00",
          "& svg > *": {
            fill: "#d4ff00",
          },
        },
      },
      disabled: {
        background: "grey.600",
        color: "grey.800",
        border: "none",
        cursor: "not-allowed",
      },
    },
  }),



  ({ isFullwidth, iconColor }:ButtonStyleProps) =>
    //passiamo il colore
    css({
      display: "inline-flex",
      justifyContent: "center",
      alignItems: "center",
      width: isFullwidth ? "100%" : undefined,
      transition: "all 250ms, transform 0.1s ease-in-out",
      fontWeight: "600",
      outline: "none",
      whiteSpace: "nowrap",
      userSelect: "none",
      cursor: "pointer",
      letterSpacing: "0.1rem",
      "& svg > *": {
        fill: iconColor ? iconColor : "white",
        transition: "all 250ms, transform 0.1s ease-in-out",
      },
    }),


    //proprietà importate
  compose(space, typography, color, position, shadow, border, layout)
)


//COMPONENTE STILE DEL CONTENUTO DEL BOTTONE
const StyledContent = styled("div")({
  transition: "all 125ms",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
})

//COMPONENTE ICONE
const ButtonIcon = styled.span<SpaceProps>(
  {
    display: "inline-flex",
    alignSelf: "center",
    fontSize: "16px",
    flexShrink: 0,
    color: "inherit",
  },
  space
)

const Button = ({ variant, leftIcon, rightIcon, children, isLoading = false, ...rest}:ButtonProps) => {

  return (
    <StyledButton
      disabled={isLoading}
      variant={isLoading ? "disabled" : variant || "contained"}
      {...rest}
    >
      <StyledContent>
        {!isLoading && leftIcon && (
          <ButtonIcon mr='6px'> {leftIcon} </ButtonIcon>
        )}

        {children}

        {!isLoading && rightIcon && (
          <ButtonIcon ml='6px'> {rightIcon} </ButtonIcon>
        )}
      </StyledContent>
    </StyledButton>
  );
};

export default Button;