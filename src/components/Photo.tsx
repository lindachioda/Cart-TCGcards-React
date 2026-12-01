import styled from "styled-components";
import { Box, Button, Skeleton, Stack } from "../styled";
import { useState } from "react";
import type { AppDispatch, Card, CardProps } from "./type";
import { addSingleElementToCart } from "../reducer/cart-reducer";
import { useDispatch } from "react-redux";
import ColoredCart from "../assets/images/purple-cart.svg?react";

//creato con styled
const Card = styled(Box)<CardProps>`
  &:hover {
//all'hover come viene mostrata foto
    .card-action {
      opacity: 1;
      visibility: visible;
      transform: rotateX(0deg);
      height: 100% !important;
    }
  }
  //proprietà per alzare tendina sulla photo con contatto mouse
  .card-action {
    opacity: 0;
    visibility: hidden;
    transition: all 125ms linear;
    transform: rotateX(-90deg);
    height: 0px;
    overflow: hidden;
  }
`;


const Photo = (card: Card) => {
  //per quando la foto è caricata:
 const { name, image, price } = card

  const [load, setLoad] = useState(false)

  const dispatch = useDispatch<AppDispatch>();

  // versione ad alta qualità
  const imageUrl = image ? `${image}/high.png` : undefined


  return (<Card
      //maxWidth='367px'
      height='343px'
      width='250px'
      borderRadius='4px 4px 0px 0px'
      overflowX='hidden'
      position='relative'
      style={{ transform: "translateZ(0)" }}>

      <Box width='100%' height='100%' bg="grey.100">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={name}
            width="100%"
            height="100%"
            onLoad={() => setLoad(true)}
            style={{
              display: load ? "block" : "none",
              objectFit: "contain",
            }}
          />
        )}

        {!load && (
          <Skeleton width="100%" height="100%" />
        )}

      </Box>

      <Box
        className='card-action'
        position='absolute'
        bottom='0px'
        width='100%'
        maxHeight='72px'
        bg='white'
      >
        <Stack
          justify='space-between'
          align='center'
          width='100%'
          height='100%'
          px='20px'>

          <p style={{ color: "var(--grey-800)" }}>
            {price} €
          </p>

          <Button
            onClick={() => dispatch(addSingleElementToCart(card))}
            variant={"text"}
            rightIcon={<ColoredCart />}
            iconColor='#ffcc00'
          ></Button>
        </Stack>
      </Box>
    </Card>
    )
};

export default Photo;