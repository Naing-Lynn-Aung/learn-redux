import {useUpdateProductMutation} from "../app/service/dummyData";

function UpdateProduct({productId}) {
  const [ updateProduct, { data, isError, isLoading } ] = useUpdateProductMutation();

  if(isError) {
    return <div>Error while updating product...</div>
  }

  if(isLoading) {
    return <div>Updating Product...</div>
  }

  const handleUpdateProduct = async() => {
    try {
      const updateProductData = {
        title: 'Updated Product Title',
        description: 'Updated Product Description',
      }
      await updateProduct({id: productId, updateProduct: updateProductData})
    } catch (err) {
      console.error("Failed to update product: ", err);
    }
  }

  return (
    <div>
      <h1>{data?.title}</h1>
      <h1>{data?.description}</h1>
      <button onClick={handleUpdateProduct} disabled={isLoading}>Update Product</button>
    </div>
  )
}

export default UpdateProduct