const UserCard = ({ user, updateAvatar }) => {
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      updateAvatar(user.id, URL.createObjectURL(file));
    }
  };

  return (
    <div className="card">
      <img src={user.image} alt="profile" className="avatar" />
      {/* <input type="file" onChange={handleImageChange} /> */}
      <h3>{user.first_name} {user.last_name}</h3>
      <p>{user.email}</p>
    </div>
  );
};
export default UserCard;