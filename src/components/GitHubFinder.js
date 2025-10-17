import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const GitHubFinder = () => {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchUser = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError('');
    setUser(null);
    setRepos([]);

    try {
      // Fetch user data
      const userResponse = await fetch(`https://api.github.com/users/${username}`);
      if (!userResponse.ok) {
        throw new Error('User not found');
      }
      const userData = await userResponse.json();

      // Fetch user repositories
      const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
      const reposData = await reposResponse.json();

      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: '#f1e05a',
      TypeScript: '#2b7489',
      Python: '#3572A5',
      Java: '#b07219',
      'C++': '#f34b7d',
      'C#': '#239120',
      Go: '#00ADD8',
      Rust: '#dea584',
      PHP: '#4F5D95',
      Ruby: '#701516',
      Swift: '#ffac45',
      Kotlin: '#F18E33',
      HTML: '#e34c26',
      CSS: '#563d7c',
      Vue: '#2c3e50',
      React: '#61dafb',
      Angular: '#dd0031'
    };
    return colors[language] || '#586069';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
        <h1>GitHub User Finder</h1>
        <p>Search for GitHub users and explore their repositories</p>
      </div>

      <div className="github-finder">
        <form onSubmit={searchUser} className="search-form">
          <div className="search-input-group">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username..."
              className="search-input"
            />
            <button type="submit" className="search-button" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>

        {error && (
          <div className="error-message">
            <h3>Error</h3>
            <p>{error}</p>
          </div>
        )}

        {user && (
          <div className="github-user-profile">
            <div className="user-profile-header">
              <img 
                src={user.avatar_url} 
                alt={user.login}
                className="github-avatar"
              />
              <div className="user-profile-info">
                <h2>{user.name || user.login}</h2>
                <p className="github-username">@{user.login}</p>
                {user.bio && <p className="github-bio">{user.bio}</p>}
                <div className="user-stats">
                  <div className="stat">
                    <strong>{user.public_repos}</strong>
                    <span>Repositories</span>
                  </div>
                  <div className="stat">
                    <strong>{user.followers}</strong>
                    <span>Followers</span>
                  </div>
                  <div className="stat">
                    <strong>{user.following}</strong>
                    <span>Following</span>
                  </div>
                </div>
                <div className="user-meta">
                  {user.location && <p>📍 {user.location}</p>}
                  {user.blog && <p>🌐 <a href={user.blog} target="_blank" rel="noopener noreferrer">{user.blog}</a></p>}
                  <p>Joined {formatDate(user.created_at)}</p>
                </div>
              </div>
            </div>

            {repos.length > 0 && (
              <div className="repositories-section">
                <h3>Recent Repositories</h3>
                <div className="repositories-grid">
                  {repos.map(repo => (
                    <div key={repo.id} className="repository-card">
                      <div className="repo-header">
                        <h4 className="repo-name">
                          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                            {repo.name}
                          </a>
                        </h4>
                        {repo.private ? (
                          <span className="repo-visibility private">Private</span>
                        ) : (
                          <span className="repo-visibility public">Public</span>
                        )}
                      </div>
                      
                      {repo.description && (
                        <p className="repo-description">{repo.description}</p>
                      )}
                      
                      <div className="repo-meta">
                        {repo.language && (
                          <span 
                            className="repo-language"
                            style={{ color: getLanguageColor(repo.language) }}
                          >
                            <span 
                              className="language-dot"
                              style={{ backgroundColor: getLanguageColor(repo.language) }}
                            ></span>
                            {repo.language}
                          </span>
                        )}
                        <span className="repo-stars">⭐ {repo.stargazers_count}</span>
                        <span className="repo-forks">🍴 {repo.forks_count}</span>
                        <span className="repo-updated">Updated {formatDate(repo.updated_at)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GitHubFinder;
