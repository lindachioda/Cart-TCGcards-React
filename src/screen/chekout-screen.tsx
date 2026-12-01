
import { useDispatch, useSelector } from "react-redux";
import Layout from "../components/layout";
import { Box, Button, Container, InputWrapper, Stack } from "../styled";
import type { AppDispatch, RootState } from "../reducer/store";
import {cleanCart, payOrder, removeFromCart} from "../reducer/cart-reducer";
import { RiDeleteBack2Fill } from "react-icons/ri";
//form submit:
import { Formik } from "formik";
//validazione form:
import * as Yup from "yup";


// IL FORM FINALE E' IN FONDO AL FILE COMMENTATO !

//valori Formik
const initialValues = {
  name: "",
  cognome: "",
  card: "",
  address: "",
  civico: "",
  cap: "",
}

//YUP validazione dei campi form
const validationSchema = Yup.object({
  name: Yup.string().max(75, "Can not have more then 75 characters")
    .min(2, "Please insert at least 2 charcater")
    .required("You must provide a name"),

  cognome: Yup.string().max(100, "Can not have more then 100 characters")
    .min(2, "Please insert at least 2 charcater")
    .required("You must provide a surname"),

  card: Yup.string().max(25, "Card Must have 25 number")
    .min(25, "Card must have 25 number")
    .required(),

  address: Yup.string() .max(75, "Can not have more then 75 characters")
    .min(2, "Please insert at least 2 charcater")
    .required("You must provide a valid address"),

  civico: Yup.number().max(10000, "Can't be greater than 10.000, 00")
    .positive("You can't provide negative number")
    .moreThan(0, "0 is not allowed")
    .required("Insert Civico"),

  cap: Yup.string().max(10, "Allowed Max 10 char")
    .min(3, "Insert at least 3 char")
    .required("You must provide a valid address"),
})


const CheckoutScreen = () => {

 const { cart, total } = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch<AppDispatch>()

  console.log("CART:", cart);
console.log("ARRAY:", Array.isArray(cart));

  return (
    <Layout>
      <Container size='fullwidth' mb='118px'>
        <Container size='xl' mt='96px'>
          <Box>
            <h1>Carrello</h1>
          </Box>
          <Stack className="cart-layout"  spacing='64px' align='center' mt='72px'>
            <Stack direction='column' spacing='48px' flex='1 1 auto'>
              <Stack justify='flex-end'>
                <Button
                  variant='text'
                  size='sm'
                  onClick={() => dispatch(cleanCart())}
                >
                  Remove all
                </Button>
              </Stack>
              {cart && cart.length > 0 ? (
                cart.map((item) => {
                  return (
                    <Box key={item.id}>
                      <Stack justify='space-around' align='start'>
                        <Stack spacing='24px'>
                          <Box
                            position='relative'
                            overflow='hidden'
                            maxWidth='100px'
                            maxHeight='150px'
                            borderRadius='4px'
                            width='100%'
                            height='100%'
                            transform='translateZ(0)'
                            display='flex'
                            justifyContent='center'
                            alignItems='center'>

                            {item.image && (
                              <img
                              src={`${item.image}/high.png`}
                              alt={item.name}
                              style={{
                                   width: "100%",
                                   height: "100%",
                                   objectFit: "contain",
                               }}
                            />
                           )}

                          </Box>
                          <Stack
                            direction='column'
                            align='start'
                            justify='space-between'>

                            <Box color='#ffcc00'>
                              <h5>Categoria</h5>
                            </Box>

                            <Box>
                              <h6 style={{ color: "grey.700" }}> HP: {item.hp ?? "N/D"}</h6>
                              <p>{item.name} - {item.price} €</p>
                            </Box>

                          </Stack>
                        </Stack>

                        <Button
                          variant='text'
                          size='md'
                          iconColor='#ffcc00'
                          onClick={() => {
                            dispatch(removeFromCart(item))
                          }}
                          rightIcon={<RiDeleteBack2Fill size={24} />}>
                          </Button>

                      </Stack>
                    </Box>
                  )
                })

              ) : (
                <h4>Nessun Elemento nel Carrello</h4>
              )}

            </Stack>

            <Box
            className="form-container"
              border='1px solid'
              borderColor='grey.700'
              borderRadius='8px'
              px='36px'
              py='56px'
              bg='grey.900'
              maxWidth='534px'
            >
              <Box mb='36px'>
                <h3>Dati di pagamento</h3>
              </Box>



              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                  console.log(values)
                  setTimeout(() => {
                    dispatch(payOrder());
                    setSubmitting(false);
                  }, 400);
                }}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  isSubmitting,
                  isValid,
                  dirty,
                }) => (
                  <form onSubmit={handleSubmit}>
                    <Stack direction='column' spacing='36px'>
                      <Stack className="form-row" justify='space-between' align='center'>
                     
                        <Box>                    
                          <InputWrapper
                            onChange={handleChange}
                            value={values.name}
                            width='200px'
                            name='name'
                            onBlur={handleBlur}
                            borderColor={ errors.name ? "var(--error)" : "initial" }
                            placeholder='nome'/>
                          {touched.name && errors.name ? (
                            <p style={{
                                color: "var(--error)",
                                marginTop: "6px",
                                fontSize: "8px",
                                textAlign: "right",
                              }}>

                              {errors.name}
                            </p>
                          ) : (
                            <div
                              style={{
                                height: "8px",
                              }}></div>
                          )}
                        </Box>

                        <Box>
                          <InputWrapper
                            onChange={handleChange}
                            value={values.cognome}
                            width='200px'
                            name='cognome'
                            placeholder='cognome'
                            borderColor={
                              errors.cognome ? "var(--error)" : "initial"
                            }
                            onBlur={handleBlur}
                          />
                          {touched.cognome && errors.cognome ? (
                            <p
                              style={{
                                color: "var(--error)",
                                marginTop: "6px",
                                fontSize: "8px",
                                textAlign: "right",
                              }}
                            >
                              {errors.cognome}
                            </p>
                          ) : (
                            <div
                              style={{
                                height: "8px",
                              }}
                            ></div>
                          )}
                        </Box>
                      </Stack>

                      <Box width='100%'>
                        <InputWrapper
                          width='100%'
                          onChange={handleChange}
                          value={values.card}
                          placeholder='carta di credito'
                          borderColor={errors.card ? "var(--error)" : "initial"}
                          name='card'
                          onBlur={handleBlur}/>

                        {touched.card && errors.card ? (
                          <p
                            style={{
                              color: "var(--error)",
                              marginTop: "6px",
                              fontSize: "8px",
                              textAlign: "right",
                            }}>
                            {errors.card}
                          </p>
                        ) : (
                          <div
                            style={{
                              height: "8px",
                            }}></div>
                        )}
                      </Box>
                      <Stack className="form-row" spacing='10px' align='center'>

                        <Box>
                          <InputWrapper
                            onChange={handleChange}
                            value={values.address}
                            width='238px'
                            name='address'
                            placeholder='Indirizzo'
                            borderColor={
                              errors.address ? "var(--error)" : "initial"
                            }
                            onBlur={handleBlur}
                          />
                          {touched.address && errors.address ? (
                            <p
                              style={{
                                color: "var(--error)",
                                marginTop: "6px",
                                fontSize: "8px",
                                textAlign: "right",
                              }}
                            >
                              {errors.address}
                            </p>
                          ) : (
                            <div
                              style={{
                                height: "8px",
                              }}></div>
                          )}
                        </Box>

                        <Box>
                          <InputWrapper
                            onChange={handleChange}
                            value={values.civico}
                            width='100px'
                            name='civico'
                            placeholder='Numero'
                            borderColor={
                              errors.civico ? "var(--error)" : "initial"
                            }
                            onBlur={handleBlur}/>

                          {touched.civico && errors.civico ? (
                            <p
                              style={{
                                color: "var(--error)",
                                marginTop: "6px",
                                fontSize: "8px",
                                textAlign: "right",
                              }}>

                              {errors.civico}
                            </p>
                          ) : (
                            <div
                              style={{
                                height: "8px",
                              }}
                            ></div>
                          )}
                        </Box>

                        <Box>
                          <InputWrapper
                            onChange={handleChange}
                            value={values.cap}
                            width='100px'
                            name='cap'
                            placeholder='CAP'
                            borderColor={
                              errors.name ? "var(--error)" : "initial"
                            }
                            onBlur={handleBlur}
                          />
                          {touched.cap && errors.cap ? (
                            <p
                              style={{
                                color: "var(--error)",
                                marginTop: "6px",
                                fontSize: "8px",
                                textAlign: "right",
                              }}
                            >
                              {errors.cap}
                            </p>
                          ) : (
                            <div
                              style={{
                                height: "8px",
                              }}
                            ></div>
                          )}
                        </Box>
                      </Stack>
                      <Stack className="form-row" justify='space-between' align='center'>
                        <h2>{total} €</h2>
                        <Button
                          type='submit'
                          variant={
                            isSubmitting || !isValid || !dirty
                              ? "disabled"
                              : "contained"
                          }
                          size='md'
                          disabled={isSubmitting}
                        >
                          Procedi all'acquisto
                        </Button>
                      </Stack>
                    </Stack>

                  </form>
                )}
              </Formik>

            </Box>
          </Stack>
        </Container>
      </Container>
    </Layout>
  )
}

export default CheckoutScreen;