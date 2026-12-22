# TaskFlow


## Database creation queries:
CREATE DATABASE taskflow;

## Creating user table:
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    mode VARCHAR(20) DEFAULT 'light'
);

## For creating Todo list:
CREATE TABLE todo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    userId INT NOT NULL,
    status BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (userId) REFERENCES users(id)
);