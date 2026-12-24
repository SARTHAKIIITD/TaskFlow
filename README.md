# TaskFlow


## Database creation:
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

## Creating Kaban table:
CREATE TABLE kanban (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    status ENUM('todo', 'in-progress', 'done') DEFAULT 'todo',
    userId INT NOT NULL,
    priority ENUM('Low', 'Medium', 'High') DEFAULT 'Low',
    FOREIGN KEY (userId) REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

## Creating Todo list:
CREATE TABLE todo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    userId INT NOT NULL,
    status BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (userId) REFERENCES users(id)
);