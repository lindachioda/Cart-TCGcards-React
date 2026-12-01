
import { useDispatch, useSelector } from "react-redux";
import Layout from "../components/layout";
import { fetchData, saveQuery, updatePage } from "../reducer/api-reducer";
import { useParams } from "react-router-dom";
import type { AppDispatch, RootState } from "../reducer/store";
import { useCallback, useEffect, useState } from "react";
import { Container, Stack } from "../styled";
import Paginator from "../components/Paginator";
import { rowalizer } from "../utilies/helper";
import PhotoSection from "../components/Photo-Section";

const PaginatedScreen = () => {
  const { page } = useParams()
  const { query: { query, path, type, itemPerPage },  error, loading,  photos} = useSelector((state: RootState) => state.photos)
  const [item_per_page, set_item_per_page] = useState(itemPerPage);
  const dispatch = useDispatch<AppDispatch>()

   const photoList = photos ?? []

  const selectItemPerPage = (e:React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    set_item_per_page(parseInt(value, 10))
  }

//per cambiare pagina
  const fetchPaginatedData = useCallback(() => {
    dispatch(updatePage(page))
    dispatch(fetchData(`${path}per_page=${item_per_page}&page=${page}`))
    dispatch(
      saveQuery({query, type, path, itemPerPage: item_per_page })
    )
  }, [dispatch, item_per_page, page, query, type, path ]);


  useEffect(() => {
    fetchPaginatedData()
  }, [fetchPaginatedData])

  return (
    <Layout>
      <Container mt='72px'>
        <Stack direction='column' spacing='118px'>


          {!loading && !error.status && photoList.length > 0 ? (
            rowalizer(photoList).map((row, index) => (<PhotoSection row={row} key={index} index={index}/>
            ))
          ) : !loading && error.status ? (
          <h3> {error.message.length > 0 ? error.message : "Sorry, there was an Error. Try Again"}</h3>
          ) : (
          <h3>Loading...</h3>
          )}


          <Stack justify='flex-end'>
            <p style={{ color: "var(--grey-700)"}}>
              Item per Page{" "}
              <select
                value={item_per_page ?? ""}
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
      <Paginator />
    </Layout>
  );
};

export default PaginatedScreen;