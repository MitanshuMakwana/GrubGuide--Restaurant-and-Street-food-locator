# GrubGuide 🍽️

## Overview

GrubGuide is a restaurant discovery and table booking web application designed to help users find restaurants and street food locations based on their preferred city, area, cuisine, and food type. The platform provides restaurant details, ratings, menus, and table booking functionality through a user-friendly interface.

This project was developed as a college project to demonstrate full-stack web development concepts using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

---

## Features

### User Features

* Browse restaurants and street food locations
* Search by city and area
* Filter restaurants based on cuisine type
* View restaurant details including:

  * Name
  * Address
  * Location
  * Timing
  * Images
* View restaurant menus
* Book tables online
* Submit ratings and reviews
* User registration and login system
* Secure authentication and session management

### Restaurant Features

* Restaurant registration system
* Add restaurant information
* Upload restaurant images
* Specify cuisine and food category
* Display restaurant listings dynamically

---

## Supported Locations

### Ahmedabad

* Sindhu Bhavan
* Navrangpura
* Satellite
* Ashram Road
* New C.G. Road

### Gandhinagar

* Sargasan
* Kudasan
* Gift City
* GH-4
* Infocity

---

## Food Categories

### Restaurant Food

* Gujarati
* Chinese
* Italian
* Continental
* Other cuisines

### Street Food

* Chinese Street Food
* Italian Street Food
* Additional local food categories

---

## Technology Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication & Security

* bcryptjs
* express-session

### File Upload

* multer

---

## Project Structure

```text
## Project Structure

```text
PROJECT/
│
├── models/
│
├── public/
│   ├── css/
│   ├── images/
│   └── js/
│
├── routes/
│   └── restaurantRoutes.js/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```
```
## Screenshots

### Home Page

![Home Page](screenshots/home.png)

---

### Restaurant Listing

![Restaurant Listing](screenshots/restaurant.png)

---

### Sign-Up Page

![Sign-Up Page](screenshots/signup.png)

---

### Login Page

![Login Page](screenshots/login.png)

---

### Cuisine List

![Cuisine List](screenshots/cuisine.png)

---

### Table Booking Page

![Table Booking Page](screenshots/table-booking.png)

---

### Rating & Review Page

![Rating Page](screenshots/rating.png)

---

### Contact-Us Page

![Contact-Us Page](screenshots/contact.png)

---

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/grubguide.git
```

### 2. Navigate to Project Folder

```bash
cd grubguide
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/restro
SESSION_SECRET=your_secret_key
```

### 5. Start MongoDB

Make sure MongoDB is running on your system.

### 6. Run the Application

```bash
node server.js
```

Or using nodemon:

```bash
nodemon server.js
```

### 7. Open in Browser

```text
http://localhost:3000
```

---

## Database

Database Name:

```text
restro
```

Collections:

* users
* restaurants
* ratings
* bookings

---

## Future Enhancements

* Google Maps Integration
* Real-Time Table Availability
* Online Food Ordering
* Payment Gateway Integration
* AI-Based Restaurant Recommendations
* Restaurant Analytics Dashboard
* Mobile Application Development
* Admin Panel for Restaurant Management

---

## Learning Outcomes

This project helped in understanding:

* Full Stack Web Development
* REST APIs
* MongoDB Database Operations
* User Authentication
* Session Management
* File Upload Handling
* Frontend UI Design
* Client-Server Architecture

---

## Author

**Mitanshu**


