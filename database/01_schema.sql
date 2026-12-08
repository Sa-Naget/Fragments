-- Dear, Muti. Here's the file you asked for
-- Fragment's schema
-- Set to UTF8mb4 just because

CREATE DATABASE IF NOT EXISTS fragments
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE fragments;

-- Universes
CREATE TABLE aus (
  id          CHAR(36)      NOT NULL PRIMARY KEY,
  slug        VARCHAR(255)  NOT NULL UNIQUE,
  title       VARCHAR(255)  NOT NULL,
  description TEXT          NULL,
  cover_image VARCHAR(500)  NULL,
  created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Subjects
CREATE TABLE characters (
  id                CHAR(36)      NOT NULL PRIMARY KEY,
  slug              VARCHAR(255)  NOT NULL UNIQUE,
  name              VARCHAR(255)  NOT NULL,
  short_bio         TEXT          NULL,
  tags              JSON          NULL,
  avatar            VARCHAR(500)  NULL,
  generation        VARCHAR(50)   NULL,
  fate_number       VARCHAR(50)   NULL,
  family_name       VARCHAR(255)  NULL,
  branding          VARCHAR(255)  NULL,
  status            VARCHAR(50)   NULL,
  age               VARCHAR(20)   NULL,
  birthplace        VARCHAR(255)  NULL,
  current_residence VARCHAR(255)  NULL,
  hair_color        VARCHAR(100)  NULL,
  highlight        VARCHAR(255)  NULL,
  eye_color         VARCHAR(255)  NULL,
  height            VARCHAR(50)   NULL,
  skills            JSON          NULL,
  tools             JSON          NULL,
  created_at        DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Fragments
CREATE TABLE posts (
  id            CHAR(36)        NOT NULL PRIMARY KEY,
  au_id         CHAR(36)        NULL,
  type          VARCHAR(50)     NOT NULL DEFAULT 'text',
  date          DATE            NULL,
  title         VARCHAR(500)    NULL,
  content       TEXT            NULL,
  source_link   VARCHAR(1000)   NULL,
  created_at    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_post_au
    FOREIGN KEY (au_id) REFERENCES aus(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Character <-> AU join table (many-to-many)
CREATE TABLE character_aus (
  character_id CHAR(36) NOT NULL,
  au_id        CHAR(36) NOT NULL,
  PRIMARY KEY (character_id, au_id),
  CONSTRAINT fk_character_aus_character
    FOREIGN KEY (character_id) REFERENCES characters(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_character_aus_au
    FOREIGN KEY (au_id) REFERENCES aus(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Admin Authentication
-- There's a record of 4 known and registred admin: Muti, Sabichka, Petrofa, Colpa
CREATE TABLE admin_users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
