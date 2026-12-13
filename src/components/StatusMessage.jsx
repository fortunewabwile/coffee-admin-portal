function StatusMessage({ loading, error }) {
  if (loading) {
    return (
      <p>
        Loading... The server may be waking up, which can take up to a minute.
      </p>
    )
  }
  if (error) return <p>Something went wrong: {error}</p>
  return null
}

export default StatusMessage