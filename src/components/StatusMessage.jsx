function StatusMessage({ loading, error }) {
  if (loading) return <p>Loading...</p>
  if (error) return <p>Something went wrong: {error}</p>
  return null
}

export default StatusMessage