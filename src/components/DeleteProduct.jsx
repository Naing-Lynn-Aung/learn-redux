import {useDeleteProductMutation} from "../app/service/dummyData";

function DeleteProduct({productId}) {
  const [ deleteProduct, { data, isError, isLoading } ] = useDeleteProductMutation();
  if(isError) {
    return <div>Error while deleting new product...</div>
  }

  if(isLoading) {
    return <div>Deleting Product...</div>
  }

  const handleDeleteProduct = async() => {
    try {
      await deleteProduct(productId)
    } catch (err) {
      console.error("Failed to delete product: ", err);
    }
  }
  return (
    <div>
      <h1>{data?.title ? `${data?.title} successfully deleted` : ''}</h1>
      <button onClick={handleDeleteProduct} disabled={isLoading}>Delete Product</button>
    </div>
  )
}

export default DeleteProduct