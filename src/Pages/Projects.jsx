import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  const fetchRepos = () => {
    setLoading(true);
    setError(false);

    fetch("https://api.github.com/users/Ayushi-1205/repos")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch");
        }
        return response.json();
      })
      .then((data) => {
        setRepos(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage retry={fetchRepos} />;
  }

  return (
    <section>
      <h2>GitHub Projects</h2>

      <input
        type="text"
        placeholder="Search Repository..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredRepos.map((repo) => (
        <div className="repo-card" key={repo.id}>
          <h3>{repo.name}</h3>

          <p>⭐ {repo.stargazers_count}</p>

          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
          >
            View Repository
          </a>
        </div>
      ))}
    </section>
  );
}

export default Projects;