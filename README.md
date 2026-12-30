Project Overview
The Real Estate Property Management System is a web-based application designed to make property-related tasks easier to manage. It provides a platform for managing property information and viewing property listings through a user-friendly interface.
Objectives
Organize and manage property information.
Display available property listings.
Make property details easier to access.
Simplify common property management tasks.
Features
Add new property details
View property listings and details
Update property information
Delete property records
User-friendly interface
Frontend and backend integration
Technologies Used
Frontend
React.js
HTML
CSS
JavaScript
Backend
Java
Spring Boot
REST APIs
Database
MySQL
Tools
Visual Studio Code
Git and GitHub
Maven
Update this section if your implementation uses different technologies.
Project Structure
realestate/
├── realestate-frontend/
│   └── src/
├── src/
│   └── main/
│       ├── java/
│       └── resources/
├── pom.xml
└── README.md
Getting Started
Prerequisites
Install the following before running the project:
Java JDK
Maven
Node.js and npm
MySQL (if configured as the project database)
1. Clone the repository
git clone https://github.com/MadhavaReddy6/realestate.git
cd realestate
2. Run the backend
From the project root directory:
mvn spring-boot:run
3. Run the frontend
Open another terminal:
cd realestate-frontend
npm install
npm start
If the frontend was created with Vite, use npm run dev instead of npm start.
Configuration
If the application uses MySQL, configure the database connection in the backend configuration file (usually src/main/resources/application.properties). Use your own local database name, username, and password. Do not commit passwords or other secrets to GitHub.
Future Enhancements
User registration and login
Admin dashboard
Property search and filtering
Property image uploads
Property booking management
Payment integration
Developer
Madhava Reddy Kambapu
GitHub: MadhavaReddy6
License
This project is developed for educational and learning purposes.
