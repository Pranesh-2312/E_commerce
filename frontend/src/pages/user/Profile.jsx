function Profile() {
  return (
    <div className="form-page">
      <h2>Profile Management</h2>

      <form>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Phone" />
        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
}

export default Profile;