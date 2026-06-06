const db = require('../config/db');
const { analyzeGitHubUser } = require('../services/githubService');

// POST /api/profiles/analyze/:username
// Fetch from GitHub and store in DB
async function analyzeProfile(req, res) {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({ success: false, message: 'Username is required' });
    }

    // Fetch and analyze from GitHub
    const data = await analyzeGitHubUser(username);

    // Insert or update in MySQL
    const query = `
      INSERT INTO profiles 
        (username, name, bio, avatar_url, github_url, location, company, blog, email,
         public_repos, followers, following, total_stars, most_used_language, account_age_days)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        bio = VALUES(bio),
        avatar_url = VALUES(avatar_url),
        location = VALUES(location),
        company = VALUES(company),
        blog = VALUES(blog),
        email = VALUES(email),
        public_repos = VALUES(public_repos),
        followers = VALUES(followers),
        following = VALUES(following),
        total_stars = VALUES(total_stars),
        most_used_language = VALUES(most_used_language),
        account_age_days = VALUES(account_age_days),
        updated_at = CURRENT_TIMESTAMP
    `;

    await db.execute(query, [
      data.username, data.name, data.bio, data.avatar_url, data.github_url,
      data.location, data.company, data.blog, data.email,
      data.public_repos, data.followers, data.following,
      data.total_stars, data.most_used_language, data.account_age_days
    ]);

    return res.status(200).json({
      success: true,
      message: `Profile of '${username}' analyzed and stored successfully!`,
      data
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// GET /api/profiles
// Fetch all stored profiles
async function getAllProfiles(req, res) {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM profiles ORDER BY analyzed_at DESC'
    );
    return res.status(200).json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// GET /api/profiles/:username
// Fetch single profile by username
async function getProfile(req, res) {
  try {
    const { username } = req.params;
    const [rows] = await db.execute(
      'SELECT * FROM profiles WHERE username = ?', [username]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Profile '${username}' not found. Please analyze it first.`
      });
    }

    return res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE /api/profiles/:username
// Delete a profile
async function deleteProfile(req, res) {
  try {
    const { username } = req.params;
    const [result] = await db.execute(
      'DELETE FROM profiles WHERE username = ?', [username]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    return res.status(200).json({
      success: true,
      message: `Profile '${username}' deleted successfully`
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = { analyzeProfile, getAllProfiles, getProfile, deleteProfile };
