-- ProWelders Platform Database Schema
-- MySQL 8.x
-- Created: 2026-03-20

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS `project_bids`;
DROP TABLE IF EXISTS `reviews`;
DROP TABLE IF EXISTS `favorites`;
DROP TABLE IF EXISTS `messages`;
DROP TABLE IF EXISTS `projects`;
DROP TABLE IF EXISTS `portfolio_images`;
DROP TABLE IF EXISTS `welder_certifications`;
DROP TABLE IF EXISTS `welder_services`;
DROP TABLE IF EXISTS `welder_profiles`;
DROP TABLE IF EXISTS `users`;

-- ============================================
-- Users Table (Base for al