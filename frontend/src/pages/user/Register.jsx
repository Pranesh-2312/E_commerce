function Register() {
  return (
    <div className="form-page">
      <h2>User Registration</h2>

      <form>
        <input type="text" placeholder="Enter Name" />
        <input type="email" placeholder="Enter Email" />
        <input type="password" placeholder="Enter Password" />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;