import { useDispatch, useSelector } from "react-redux";
import { Box, Button, Container, InputWrapper, Stack } from "../styled";
import { rowalizer } from "../utilies/helper";
import PhotoSection from "./Photo-Section";
import type { AppDispatch, RootState } from "./type";
import { useEffect, useState } from "react";
import { cleanError } from "../reducer/api-reducer";
import { catchError } from "../reducer/api-reducer";
import SearchIcon from "../assets/images/search-media.svg?react";
import  {saveQuery} from "../reducer/api-reducer";
//import  {updatePage} from "../reducer/api-reducer";
import  {fetchData} from "../reducer/api-reducer";
 //importa ROWALIZER

const HomeBody = () => {

  //passo i valori di api-reducer per fetchare:
  //const dispatch = useDispatch()
  const dispatch = useDispatch<AppDispatch>()

  const {photos, error, loading, query: lastSearch} = useSelector((state: RootState) => state.photos)

//seleziona pagione
  const [itemPerPage, setItemPerPage] = useState(lastSearch.itemPerPage || 12);
  
//gestire scelta foto input
   const [query, setQuery] = useState(lastSearch.query || "")

//RESPONSIVE PHOTO
const [cardsPerRow, setCardsPerRow] = useState(4)

  const photoList = photos ?? []

  //funzione per selezionare pagine:
  const selectItemPerPage = (e:React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setItemPerPage(parseInt(value, 10));
  }



  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    dispatch(cleanError());
    const { value } = e.target;
    setQuery(value);
  };

const searchPhoto = (page = 1) => {
    fetchPhotos("search", page);
  }

//funzone per gestire le foto e scegliere:
  const fetchPhotos = (type: string = "popular", page: number = 1) => {
    let apiUrl;
    if (type === "search") {
      if (!query.trim()) {
       dispatch(catchError("Insert at least 1 character"))
        return;
      }
      apiUrl = `cards?name=${encodeURIComponent(query)}&`;
    } else {
      apiUrl = "cards?";
    }
    //dispatch(updatePage(page));
    dispatch(fetchData(`${apiUrl}pagination:itemsPerPage=${itemPerPage}&pagination:page=${page}`));
    dispatch(
      //GESIONE FORM
      saveQuery({
        //trim: che tutti gli spazi del form si elimino
        path: apiUrl, itemPerPage, type, query,
      })
    )
  }

  //useEffect RESPONSIVE
  useEffect(() => {
  const updateCardsPerRow = () => {
    if (window.innerWidth < 568) {
      setCardsPerRow(1)
    } else if (window.innerWidth < 769) {
      setCardsPerRow(2)
    } else {
      setCardsPerRow(4)
    }
  }

  updateCardsPerRow()
  window.addEventListener("resize", updateCardsPerRow)

  return () => {
    window.removeEventListener("resize", updateCardsPerRow)
  }
}, [])


   useEffect(
    () => {
      if (!lastSearch.query) {
        fetchPhotos()
      } else {
        fetchPhotos(lastSearch.type)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [itemPerPage]
  )


  return <Container size='fullwidth'>
    <Container size='xl' mt='96px'>
        <Stack justify='space-between' align='end'>
          <h4>search your cards</h4>
          <p style={{color: "var(--grey-700)" }}>
      


          </p>
        </Stack>

        <Box mt='24px'>
          <Stack
            width='fit-content'
            bg='grey.900'
            borderRadius='100px'
            border='1px solid'
           borderColor={error.status ? "error" : "grey.700"}
            px='18px'
            style={{ overflowX: "hidden"}}>


            <InputWrapper
              placeholder='cerca la tua carta'
              border='none'
              pl='0px'
              value={query}
              onChange={handleChange}
            />


            <Button
              rightIcon={<SearchIcon />}
              isLoading={false}
              disabled={loading}
              variant={error.status || loading ? "disabled" : "text"}
              iconColor='grey.700'
              bg='grey.900'
              onClick={() => searchPhoto()}
            ></Button>

          </Stack>
      
        </Box>
      </Container>



       <Container size='xl' mt='72px'>
        <Stack direction='column' spacing='118px'  align={cardsPerRow < 4 ? "center" : "stretch"}>

          {!loading && !error.status && photoList.length > 0 ? (
            rowalizer(photoList, cardsPerRow).map((row, index) => (<PhotoSection row={row} key={index} index={index} />
             ))
          ) : !loading && error.status ? (
          <h3> {error.message.length > 0 ? error.message : "Sorry, there was an Error. Try Again"}</h3>
          ) : (
          <h3>Loading...</h3>
          )}



          <Stack justify='flex-end'>
            <p
              style={{
                color: "var(--grey-700)",
              }}
            >
              Item per Page{" "}
              <select
                value={itemPerPage}
                onChange={(e) => selectItemPerPage(e)}
              >
                {Array.from({ length: 7 }, (_, index) => {
                  return (index + 1) * 3;
                }).map((el) => (
                  <option value={el} key={el}>
                    {el}
                  </option>
                ))}
              </select>
            </p>
          </Stack>

        </Stack>
      </Container>

  </Container>;
};

export default HomeBody;