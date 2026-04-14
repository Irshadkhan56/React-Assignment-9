import React from "react";

function ProfileSidebar({ followers, following, location, website }) {
  return (
    <aside className="profile-sidebar">
      <div className="sidebar-card">
        <h2>Profile</h2>
        <div className="sidebar-item">
          <span>Followers</span>
          <strong>{followers}</strong>
        </div>
        <div className="sidebar-item">
          <span>Following</span>
          <strong>{following}</strong>
        </div>
        <div className="sidebar-item">
          <span>Location</span>
          <strong>{location}</strong>
        </div>
        <div className="sidebar-item">
          <span>Website</span>
          <a href={website} target="_blank" rel="noreferrer">
            {website.replace()}
          </a>
        </div>
      </div>
    </aside>
  );
}

export default ProfileSidebar;
