import { Box, Container, Stack } from "../styled";
import Logo from "../assets/images/logo-footer.png";

const Footer = () => {
  return (
    <Container size='fullwidth' mt={["24px", "72px"]} pb='72px'>

      <Container size='xl'>

        <Stack width='100%' justify='flex-start'>

          <Stack align='start' spacing='20px'>

            <Box>

              <img
            src={Logo}
            alt='img'
            style={{
              width: "100px",
              height: "100px",
            }}
          />

            </Box>

            <Stack
              direction='column'
              align='start'
              height='100%'
              spacing='20px'
              justify='center'
            >

              <Box>TCG-cards</Box>

              <Box color='grey.600'>buy, play, enjoy!</Box>

            </Stack>

          </Stack>

        </Stack>

      </Container>

    </Container>
  )
}


export default Footer;