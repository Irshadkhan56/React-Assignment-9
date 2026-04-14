import React from "react";
import RepoCard from "./RepoCard";

function RepositoryList({ repositories }) {
  return (
    <section className="repository-list">
      <div className="section-header">
        <h2>Repositories</h2>
        <p>{repositories.length} repositories</p>
      </div>
      <div className="repo-grid">
        {repositories.map((repo) => (
          <RepoCard
            key={repo.repoName}
            repoName={repo.repoName}
            description={repo.description}
            language={repo.language}
            stars={repo.stars}
          >
            {repo.children}
          </RepoCard>
        ))}
      </div>
    </section>
  );
}

export default RepositoryList;
