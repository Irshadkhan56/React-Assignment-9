import React from "react";

function RepoCard({ repoName, description, language, stars, children }) {
  return (
    <article className="repo-card">
      <div className="repo-card-header">
        <h3>{repoName}</h3>
        <p>{description}</p>
      </div>
      <div className="repo-card-meta">
        <span className="repo-language">{language}</span>
        <span className="repo-stars">⭐ {stars}</span>
      </div>
      {children && <div className="repo-card-footer">{children}</div>}
    </article>
  );
}

export default RepoCard;
