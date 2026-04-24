function Input({ label, ...props }) {
  return (
    <label>
      {label ? <span>{label}</span> : null}
      <input {...props} />
    </label>
  )
}

export default Input
