import { useAddNewProductMutation } from "../app/service/dummyData";

function AddNewProduct() {
  const [ addNewProduct, { data, isError, isLoading } ] = useAddNewProductMutation()

  if(isError) {
    return <div>Error while adding new product...</div>
  }

  if(isLoading) {
    return <div>Adding Product...</div>
  }

  const handleAddProduct = async () => {
    try {
      const newProductData = {
        id: 1,
        title: 'Amazing T-shirt',
        description: 'A cool t-shirt with amazing design',
      }
      await addNewProduct(newProductData)
    } catch (err) {
      console.error("Failed to add new product: ", err);
    }
  }

  return (
    <div>
      <h1>{data?.id}</h1>
      <h1>{data?.title}</h1>
      <h1>{data?.description}</h1>
      <button onClick={handleAddProduct} disabled={isLoading}>Add New Product</button>
    </div>
  )
}

export default AddNewProduct