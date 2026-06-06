-- Create database
CREATE DATABASE IF NOT EXISTS github_analyzer;
USE github_analyzer;

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(200),
  bio TEXT,
  avatar_url VARCHAR(500),
  github_url VARCHAR(500),
  location VARCHAR(200),
  company VARCHAR(200),
  blog VARCHAR(500),
  email VARCHAR(200),
  public_repos INT DEFAULT 0,
  followers INT DEFAULT 0,
  following INT DEFAULT 0,
  total_stars INT DEFAULT 0,
  most_used_language VARCHAR(100),
  account_age_days INT DEFAULT 0,
  analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
