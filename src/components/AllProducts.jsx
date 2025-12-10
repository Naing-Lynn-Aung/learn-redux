import { useGetAllProductsQuery } from "../app/service/dummyData.js";

function AllProducts() {
  const { data, isError, isLoading } = useGetAllProductsQuery()

  if(isError) {
    return <div>Error while fetching data...</div>
  }

  if(isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      {data?.products.map(product => (
        <div key={product.id}>
        <h1>{ product.title } </h1>
        <p>{product.description}</p>
        </div>
      ))}
    </div>
  )
}

export default AllProducts