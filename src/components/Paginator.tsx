import { Link, useParams } from "react-router-dom";
import { Button, Container, Stack } from "../styled";
import LeftIcon  from "../assets/images/left-arrow.svg?react";
import RightIcon from "../assets/images/right-arrow.svg?react";
import { useSelector } from "react-redux";
import type { RootState } from "./type";

//du bottoni per avanti e indietro pagine:
const Paginator = () => {
  //importa funzioni
const { hasNextPage, hasPrevPage } = useSelector((state: RootState) => state.photos.pagination)

//esporta currentPAge come number!!!
const { currentPage: pageParam } = useParams();
const currentPage = Number(pageParam);


//modificare il justifycontent dello Stack:
function definePaginatorFlex() {
    if (!hasNextPage && hasPrevPage) {
      return "flex-start";
    //ci sia hasNextPage e non hasPrevPage
    } else if (hasNextPage && !hasPrevPage) {
      return "flex-end";
    } //se ci sono entrambi:
    return "space-between";
  }



  return (
    <Container size='fullwidth' mt='118px'>
      <Container size='xl'>
        <Stack justify={definePaginatorFlex()} align='center' width='100%'>
          {hasPrevPage && (
            <Link
              to={currentPage === 2 ? "/" : `/photo/${currentPage - 1}`}
              style={{
                textDecoration: "none",
              }}
            >
              <Button
                size='md'
                variant='outlined'
                leftIcon={<LeftIcon />}
                iconColor='#ffcc00'
              >
                Prev
              </Button>
            </Link>
          )}

          {hasNextPage && (
            <Link
              to={`/photo/${currentPage + 1}`}
              style={{
                textDecoration: "none",
              }}
            >
              <Button
                size='md'
                variant='outlined'
                rightIcon={<RightIcon />}
                iconColor='#ffcc00'
              >
                Next
              </Button>
            </Link>
          )}
        </Stack>
      </Container>
    </Container>
  )
};

export default Paginator;