import { useProductsContext } from '../context/ProductsContext'
import AddProductForm from '../components/AddProductForm'
import ProductEditor from '../components/ProductEditor'
import StatusMessage from '../components/StatusMessage'

function AdminPortal() {
  const { loading, error } = useProductsContext()

  if (loading || error) return <StatusMessage loading={loading} error={error} />
  
  return (
    <div className="admin-layout">
      <AddProductForm />
      <ProductEditor />
    </div>
  )
}

export default AdminPortal