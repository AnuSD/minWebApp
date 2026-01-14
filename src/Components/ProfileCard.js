
const ProfileCard = () => {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
          alt="Profile"
          className="profile-image"
        />

        <h2 className="profile-name">Anuradha Belkune</h2>

        <p className="profile-bio">
          Front-End Developer skilled in HTML, CSS, JavaScript, and React.
          Passionate about creating clean and responsive user interfaces.
        </p>
      </div>
    </div>
  );
};

export default ProfileCard;
