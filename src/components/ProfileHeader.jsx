import React from "react";
import Profile from "../assets/Profile.jpeg"
function ProfileHeader({ name, username, bio }) {
  return (
    <section className="profile-header">
      <img className="profile-avatar" src={Profile} alt={`${name} :Irshadullah khan`} />
      <div className="profile-info">
        <h1>{name}</h1>
        <p className="username">@{username}</p>
        <p className="bio">{bio}</p>
      </div>
    </section>
  );
}

export default ProfileHeader;
