-- ============================================
-- ProWelders Platform - Database Schema
-- ============================================
-- Database: prowelders_db
-- Version: 1.0
-- Created: 2026-03-20
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS prowelders_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE prowelders_db;

-- ============================================
-- Table: users
-- Description: Core user accounts (both clients and welders)
-- ============================================
CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('client', 'welder', 'admin') NOT NULL DEFAULT 'client',
    profile_image VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    email_verification_token VARCHAR(255),
    password_reset_token VARCHAR(255),
    password_reset_expires DATETIME,
    preferred_language ENUM('en', 'fr') DEFAULT 'en',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: welder_profiles
-- Description: Extended profile information for welders
-- ============================================
CREATE TABLE welder_profiles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL UNIQUE,
    business_name VARCHAR(255),
    bio TEXT,
    bio_fr TEXT,
    years_of_experience INT UNSIGNED,
    hourly_rate DECIMAL(10, 2),
    service_radius INT UNSIGNED COMMENT 'Service radius in kilometers',
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    province VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Canada',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    is_mobile BOOLEAN DEFAULT FALSE COMMENT 'Can travel to client location',
    is_verified BOOLEAN DEFAULT FALSE COMMENT 'Admin verified welder',
    verification_date DATETIME,
    average_rating DECIMAL(3, 2) DEFAULT 0.00,
    total_reviews INT UNSIGNED DEFAULT 0,
    total_projects_completed INT UNSIGNED DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_city (city),
    INDEX idx_is_verified (is_verified),
    INDEX idx_average_rating (average_rating)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: welding_specializations
-- Description: Types of welding services offered
-- ============================================
CREATE TABLE welding_specializations (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name_en VARCHAR(100) NOT NULL,
    name_fr VARCHAR(100) NOT NULL,
    description_en TEXT,
    description_fr TEXT,
    icon VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_name_en (name_en)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: welder_specializations
-- Description: Junction table for welders and their specializations
-- ============================================
CREATE TABLE welder_specializations (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    welder_profile_id INT UNSIGNED NOT NULL,
    specialization_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (welder_profile_id) REFERENCES welder_profiles(id) ON DELETE CASCADE,
    FOREIGN KEY (specialization_id) REFERENCES welding_specializations(id) ON DELETE CASCADE,
    UNIQUE KEY unique_welder_specialization (welder_profile_id, specialization_id),
    INDEX idx_welder_profile_id (welder_profile_id),
    INDEX idx_specialization_id (specialization_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: certifications
-- Description: Welder certifications and credentials
-- ============================================
CREATE TABLE certifications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    welder_profile_id INT UNSIGNED NOT NULL,
    certification_name VARCHAR(255) NOT NULL,
    issuing_organization VARCHAR(255),
    issue_date DATE,
    expiry_date DATE,
    certificate_number VARCHAR(100),
    document_url VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (welder_profile_id) REFERENCES welder_profiles(id) ON DELETE CASCADE,
    INDEX idx_welder_profile_id (welder_profile_id),
    INDEX idx_expiry_date (expiry_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: portfolio_items
-- Description: Welder portfolio images and project showcases
-- ============================================
CREATE TABLE portfolio_items (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    welder_profile_id INT UNSIGNED NOT NULL,
    title VARCHAR(255),
    title_fr VARCHAR(255),
    description TEXT,
    description_fr TEXT,
    image_url VARCHAR(255) NOT NULL,
    thumbnail_url VARCHAR(255),
    display_order INT UNSIGNED DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (welder_profile_id) REFERENCES welder_profiles(id) ON DELETE CASCADE,
    INDEX idx_welder_profile_id (welder_profile_id),
    INDEX idx_is_featured (is_featured),
    INDEX idx_display_order (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: projects
-- Description: Client project postings
-- ============================================
CREATE TABLE projects (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    client_id INT UNSIGNED NOT NULL,
    title VARCHAR(255) NOT NULL,
    title_fr VARCHAR(255),
    description TEXT NOT NULL,
    description_fr TEXT,
    project_type ENUM('residential', 'commercial', 'industrial', 'artistic', 'repair', 'custom') NOT NULL,
    budget_min DECIMAL(10, 2),
    budget_max DECIMAL(10, 2),
    location_city VARCHAR(100),
    location_province VARCHAR(100),
    location_postal_code VARCHAR(20),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    preferred_start_date DATE,
    deadline DATE,
    status ENUM('draft', 'open', 'in_progress', 'completed', 'cancelled') DEFAULT 'draft',
    selected_welder_id INT UNSIGNED,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (selected_welder_id) REFERENCES welder_profiles(id) ON DELETE SET NULL,
    INDEX idx_client_id (client_id),
    INDEX idx_status (status),
    INDEX idx_project_type (project_type),
    INDEX idx_location_city (location_city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: project_images
-- Description: Images attached to project postings
-- ============================================
CREATE TABLE project_images (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    project_id INT UNSIGNED NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    thumbnail_url VARCHAR(255),
    caption VARCHAR(255),
    display_order INT UNSIGNED DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    INDEX idx_project_id (project_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: bids
-- Description: Welder bids/quotes on projects
-- ============================================
CREATE TABLE bids (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    project_id INT UNSIGNED NOT NULL,
    welder_profile_id INT UNSIGNED NOT NULL,
    bid_amount DECIMAL(10, 2) NOT NULL,
    estimated_duration INT UNSIGNED COMMENT 'Estimated days to complete',
    proposal TEXT NOT NULL,
    proposal_fr TEXT,
    status ENUM('pending', 'accepted', 'rejected', 'withdrawn') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (welder_profile_id) REFERENCES welder_profiles(id) ON DELETE CASCADE,
    INDEX idx_project_id (project_id),
    INDEX idx_welder_profile_id (welder_profile_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: reviews
-- Description: Client reviews for welders
-- ============================================
CREATE TABLE reviews (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    welder_profile_id INT UNSIGNED NOT NULL,
    client_id INT UNSIGNED NOT NULL,
    project_id INT UNSIGNED,
    rating TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    review_text_fr TEXT,
    quality_rating TINYINT UNSIGNED CHECK (quality_rating BETWEEN 1 AND 5),
    professionalism_rating TINYINT UNSIGNED CHECK (professionalism_rating BETWEEN 1 AND 5),
    communication_rating TINYINT UNSIGNED CHECK (communication_rating BETWEEN 1 AND 5),
    value_rating TINYINT UNSIGNED CHECK (value_rating BETWEEN 1 AND 5),
    welder_response TEXT,
    welder_response_fr TEXT,
    welder_response_date DATETIME,
    is_verified BOOLEAN DEFAULT FALSE COMMENT 'Verified completed project',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (welder_profile_id) REFERENCES welder_profiles(id) ON DELETE CASCADE,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    INDEX idx_welder_profile_id (welder_profile_id),
    INDEX idx_client_id (client_id),
    INDEX idx_rating (rating),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: favorites
-- Description: Client saved/favorited welders
-- ============================================
CREATE TABLE favorites (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    welder_profile_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (welder_profile_id) REFERENCES welder_profiles(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_welder (user_id, welder_profile_id),
    INDEX idx_user_id (user_id),
    INDEX idx_welder_profile_id (welder_profile_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: messages
-- Description: Direct messaging between clients and welders
-- ============================================
CREATE TABLE messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    sender_id INT UNSIGNED NOT NULL,
    recipient_id INT UNSIGNED NOT NULL,
    project_id INT UNSIGNED,
    subject VARCHAR(255),
    message_text TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    INDEX idx_sender_id (sender_id),
    INDEX idx_recipient_id (recipient_id),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: notifications
-- Description: System notifications for users
-- ============================================
CREATE TABLE notifications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    type ENUM('new_bid', 'bid_accepted', 'new_message', 'new_review', 'project_update', 'system') NOT NULL,
    title VARCHAR(255) NOT NULL,
    title_fr VARCHAR(255),
    message TEXT NOT NULL,
    message_fr TEXT,
    link_url VARCHAR(255),
    is_read BOOLEAN DEFAULT FALSE,
    read_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: refresh_tokens
-- Description: JWT refresh tokens for authentication
-- ============================================
CREATE TABLE refresh_tokens (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    token VARCHAR(500) NOT NULL UNIQUE,
    expires_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_token (token),
    INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Insert Default Welding Specializations
-- ============================================
INSERT INTO welding_specializations (name_en, name_fr, description_en, description_fr, icon) VALUES
('MIG Welding', 'Soudage MIG', 'Metal Inert Gas welding for steel and aluminum', 'Soudage au gaz inerte métallique pour acier et aluminium', 'mig-icon'),
('TIG Welding', 'Soudage TIG', 'Tungsten Inert Gas welding for precision work', 'Soudage au gaz inerte tungstène pour travaux de précision', 'tig-icon'),
('Stick Welding', 'Soudage à l''arc', 'Shielded Metal Arc Welding for heavy-duty applications', 'Soudage à l''arc avec électrode enrobée pour applications lourdes', 'stick-icon'),
('Flux-Cored Welding', 'Soudage avec fil fourré', 'High-speed welding for thick materials', 'Soudage à haute vitesse pour matériaux épais', 'flux-icon'),
('Aluminum Welding', 'Soudage d''aluminium', 'Specialized aluminum welding services', 'Services spécialisés de soudage d''aluminium', 'aluminum-icon'),
('Stainless Steel Welding', 'Soudage d''acier inoxydable', 'Stainless steel fabrication and repair', 'Fabrication et réparation d''acier inoxydable', 'stainless-icon'),
('Pipe Welding', 'Soudage de tuyaux', 'Pipeline and pipe system welding', 'Soudage de pipelines et systèmes de tuyauterie', 'pipe-icon'),
('Structural Welding', 'Soudage structural', 'Building and structural steel welding', 'Soudage de bâtiments et d''acier structural', 'structural-icon'),
('Automotive Welding', 'Soudage automobile', 'Vehicle repair and custom fabrication', 'Réparation de véhicules et fabrication sur mesure', 'automotive-icon'),
('Artistic Welding', 'Soudage artistique', 'Decorative metalwork and sculptures', 'Travail décoratif du métal et sculptures', 'artistic-icon'),
('Underwater Welding', 'Soudage sous-marin', 'Specialized underwater welding services', 'Services spécialisés de soudage sous-marin', 'underwater-icon'),
('Robotic Welding', 'Soudage robotique', 'Automated welding for production', 'Soudage automatisé pour la production', 'robotic-icon');

-- ============================================
-- End of Schema
-- ============================================
