const year = new Date().getFullYear()
function footer() {
  return (
    <footer className="bg-light border-top py-3 mt-auto">
      <div className="container text-center text-secondary">
        © {year} Computer Shop
      </div>
    </footer>
  )
}

export default footer;