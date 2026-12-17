
const GITHUB_USERNAME = "ksdevl";

const GITHUB_API_URL =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

export const fetchGithubRepos = async () => {

    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
        throw new Error(
            `GitHub API Error: ${response.status}`
        );
    }

    const repositories = await response.json();

    return repositories
        .filter(repo => !repo.fork && !repo.archived)
        .sort((a, b) =>
            new Date(b.updated_at) - new Date(a.updated_at)
        );
};
