const axios = require('axios');

const GITHUB_API = 'https://api.github.com';

const headers = {
  'Accept': 'application/vnd.github.v3+json',
  ...(process.env.GITHUB_TOKEN && {
    'Authorization': `token ${process.env.GITHUB_TOKEN}`
  })
};

// Fetch basic GitHub profile
async function fetchProfile(username) {
  const response = await axios.get(`${GITHUB_API}/users/${username}`, { headers });
  return response.data;
}

// Fetch all repos to calculate stars and most used language
async function fetchRepos(username) {
  const response = await axios.get(
    `${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated`,
    { headers }
  );
  return response.data;
}

// Calculate total stars across all repos
function calculateTotalStars(repos) {
  return repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
}

// Find most used language across all repos
function findMostUsedLanguage(repos) {
  const langCount = {};
  repos.forEach(repo => {
    if (repo.language) {
      langCount[repo.language] = (langCount[repo.language] || 0) + 1;
    }
  });
  if (Object.keys(langCount).length === 0) return null;
  return Object.keys(langCount).reduce((a, b) =>
    langCount[a] > langCount[b] ? a : b
  );
}

// Calculate account age in days
function calculateAccountAge(createdAt) {
  const created = new Date(createdAt);
  const now = new Date();
  return Math.floor((now - created) / (1000 * 60 * 60 * 24));
}

// Main function to analyze a GitHub user
async function analyzeGitHubUser(username) {
  try {
    const [profile, repos] = await Promise.all([
      fetchProfile(username),
      fetchRepos(username)
    ]);

    const totalStars = calculateTotalStars(repos);
    const mostUsedLanguage = findMostUsedLanguage(repos);
    const accountAgeDays = calculateAccountAge(profile.created_at);

    return {
      username: profile.login,
      name: profile.name,
      bio: profile.bio,
      avatar_url: profile.avatar_url,
      github_url: profile.html_url,
      location: profile.location,
      company: profile.company,
      blog: profile.blog,
      email: profile.email,
      public_repos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      total_stars: totalStars,
      most_used_language: mostUsedLanguage,
      account_age_days: accountAgeDays,
    };
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('GitHub user not found');
    }
    throw new Error('Failed to fetch GitHub data: ' + error.message);
  }
}

module.exports = { analyzeGitHubUser };
