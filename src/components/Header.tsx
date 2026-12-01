import { Box, Button, Container, Stack } from "../styled";
//importa in svg img
import Logo from "../assets/images/logo.png";
import CartIcon from "../assets/images/cart.svg?react";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <>
    <Container 
        size='fullwidth' 
        width='100%'
        position='fixed'
        background='#060c2a'
        zIndex={999}>
          

      <Stack direction='column' align='center'>

        <Container size='xl'>

          <Stack 
              justify='space-between'
              align='center'
              width='100%'
              height={["64px", "72px"]}>

            <Link to="/" style={{ textDecoration: "none"}}>
             <img
                src={Logo}
                alt='img'
                style={{
                     width: "200px",
                     height: "70px",
                     marginTop:"15px",
                  }}
              /> 
            </Link>

              <Button variant='text'>
                <Link to='/checkout'  style={{ textDecoration: "none" }}>

                  <CartIcon />

                </Link>
              </Button>
            
          </Stack>
        </Container>
      </Stack>
    </Container>

     <Box height={["64px", "72px"]} width='100%'></Box>

    </>
  )
}

export default Header;