import { useGetProductByIdQuery } from "../app/service/dummyData";

function SpecificProduct() {
  const { data, isError, isLoading } = useGetProductByIdQuery(10)

  if(isError) {
    return <div>Error while fetching data...</div>
  }

  if(isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h1>{data.title}</h1>
      <h1>{data.brand}</h1>
      <h1>{data.category}</h1>
      <p>{data.description}</p>
    </div>
  )
}

export default SpecificProduct