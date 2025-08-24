**Travlr Getaways**
===============


This project delivers a working full-stack web application with a public, customer-facing site and an administrator single-page application (SPA).
The stack is MEAN: MongoDB for data, Express and Node.js for the REST API, and Angular for the admin SPA.
The final iteration adds secure login and JWT-based authorization so only authenticated admins can create or update data.

* * * * *

**Table of Contents**
-----------------

1.  [Module Eight Journal](#module-eight-journal)
3.  [Features](#features)
4.  [Technologies Used](#technologies-used)
5.  [Setup Instructions](#setup-instructions)
6.  [Screenshots](#screenshots)
7.  [API Documentation](#api-documentation)
8.  [Testing](#testing)
9.  [Acknowledgments](#acknowledgments)

* * * * *

**Module Eight Journal**
--------------------

### Architecture

The app uses two styles of frontend development that work side by side. The customer site is served by Express and focuses on simple, fast, read-only pages. It uses plain HTML and a bit of JavaScript to render trip information and make light GET requests. The administrator UI is a full Angular SPA. It runs entirely in the browser, uses client-side routing for instant navigation, and talks to the API through Angular’s HttpClient. An HTTP interceptor attaches the JWT to protected requests, and route guards block admin pages if the user isn’t signed in.

On the backend, Node.js + Express expose REST endpoints under /api. Controllers (e.g., trips and authentication) validate input and call Mongoose models to read and write MongoDB. Passport Local validates credentials during login, and Passport JWT (or a lightweight JWT middleware) protects write routes like POST and PUT. This separation keeps the UI responsive while the server enforces rules, security, and data integrity.

Why MongoDB (NoSQL)? MongoDB stores data as flexible, JSON-like documents that map naturally to how the front end sends and receives data. It speeds iteration because the schema can evolve without heavy migrations, and Mongoose still gives us validation (required fields, types) so we keep data clean. It’s also easy to scale and a great fit for catalog-style content like “trips.”

* * * * *

### Functionality

JSON vs. JavaScript. JavaScript is the programming language running in the browser and on Node.js. JSON is just a data format. We use JSON as the “wire format” between the SPA and the API: Angular sends JSON payloads; Express parses JSON bodies; Mongoose returns data that serializes to JSON. That common format ties the front end and back end together cleanly.

Refactoring & reusable UI. Along the way, we refactored to improve clarity and reuse. On the client, we kept a single Trips service for API calls and reused form and card components so styling and logic live in one place (DRY). On the server, we centralized validation in the Mongoose schema, used one controller per resource, and corrected route wiring so PUT calls the update handler (not create). Benefits include easier testing, fewer bugs, and faster changes, because we edit one component/service instead of many copies.

Throughout the development process, several instances of **code refactoring** enhanced functionality and efficiency:

-   **Reusable Components in Angular:** The `TripCardComponent` and `TripListingComponent` were refactored to modularize the UI. This approach reduced code duplication and ensured consistent behavior across the application.
-   **API Services:** The `TripDataService` centralized all API calls, simplifying maintenance and improving code readability.

The benefits of reusable components include:

-   **Scalability:** Easier to add new features.
-   **Consistency:** UI and functionality are uniform across the application.
-   **Maintainability:** Streamlined debugging and future enhancements.

* * * * *

### Testing

Testing was a crucial part of ensuring the application worked correctly:

Endpoints and methods. We verified requests with Postman before wiring the UI:

-    GET /api/trips returns an array of trips.

-    GET /api/trips/:tripCode returns one trip or a 404 when not found.

-    POST /api/login returns a JWT on valid credentials.

-    POST/PUT on /api/trips and /api/trips/:tripCode are protected and should return 401 Unauthorized without a token.

Security checks. We confirmed the API rejects write requests with no Authorization: Bearer <token> header. After login, we repeated the same PUT with the token and received a success response and the updated trip. We also tested negative cases (missing required fields, wrong types) to ensure the API returns clear 400 errors.

UI verification. In Angular, we watched the Network tab:

Trips list loads via GET and renders without a full page reload.

Edit screens prefill via GET /trips/:code.

Saving sends a PUT with the JWT and updates only the changed parts of the page.

Removing the token triggers a 401, and the SPA routes back to login or shows an auth message.

-   **Backend Testing:** Using Postman, API endpoints were tested for both success and error scenarios. Authentication was validated by providing JWTs in the `Authorization` header for secure routes.
-   **Frontend Testing:** Angular components and services were manually tested for:
    -   Conditional rendering of admin-only features (e.g., "Add Trip" and "Edit Trip" buttons).
    -   Successful interaction with the backend to perform CRUD operations.
-   **Security Testing:** Authentication layers were tested to ensure only valid users could access admin routes. Invalid tokens and expired JWTs were handled gracefully to prevent unauthorized access.

Understanding methods and endpoints in a full stack application involves:

-   **Methods:** HTTP methods (GET, POST, PUT, DELETE) define the type of interaction with the database.
-   **Endpoints:** Define specific API routes for resource manipulation (e.g., `/api/trips`).
-   **Security:** JWT-based authentication ensures that sensitive routes are accessible only to authorized users.

* * * * *

### Reflection

This course has been instrumental in advancing my professional skills and aligning with my career goals as a full stack developer. I've gained hands-on experience in:

-   **Developing Full Stack Applications:** Building and integrating both frontend and backend components using industry-standard tools like the MEAN stack.
-   **Implementing Security Features:** Understanding the importance of JWT-based authentication and how to secure endpoints for authorized access.
-   **Database Management:** Leveraging MongoDB for efficient and scalable data storage while using Mongoose for schema validation.
-   **Building SPAs:** Creating dynamic, responsive, and feature-rich single-page applications using Angular.

Key skills developed during this course include:

-   **Modular Programming:** Refactoring components and services for maintainability and scalability.
-   **API Development and Testing:** Designing and securing RESTful APIs, as well as validating functionality using tools like Postman.
-   **Frontend-Backend Communication:** Establishing seamless data transfer and synchronization between client and server.

This project strengthened the exact skills employers ask for in junior full-stack roles. I built and debugged a full MEAN workflow end to end: designing REST endpoints, handling auth with JWTs, validating data with Mongoose, and building a component-based SPA that feels fast and professional. I also practiced disciplined testing with Postman and browser dev tools, wrote clearer documentation, and learned how to trace issues across layers (for example, fixing route wiring and ensuring the JWT guard actually runs).

Professionally, I’m more confident reading and producing system diagrams, reasoning about client vs. server responsibilities, and talking about trade-offs (SPA vs. server-rendered, NoSQL vs. SQL). I can now set up secure login, protect routes, and prove the behavior with tests. These skills—clean separation of concerns, API design, auth, frontend state and routing, and solid debugging—make me a more marketable candidate for roles in web development and full-stack engineering.

Overall, this course has significantly enhanced my ability to develop complex applications and provided me with a solid foundation in full stack development, making me a more marketable and confident candidate for roles in the tech industry. I feel prepared to tackle real-world challenges and contribute meaningfully to any development team.

* * * * *

Features
--------

### Customer-Facing Website

-   Explore and search travel packages by location, price, and duration.
-   View detailed itineraries for booked trips.
-   User account creation and login functionality.

### Admin Interface (SPA)

-   **Authentication**: Secure login for administrators.
-   **CRUD Operations**:
    -   Add, update, and delete trips.
    -   View and manage customer accounts.
-   Conditional rendering of features based on admin login status.

* * * * *

Technologies Used
-----------------

### Frontend

-   **Angular** (SPA development)
-   **Bootstrap** (Styling and responsive design)
-   **Angular Router** (Routing between components)

### Backend

-   **Node.js** (Server-side environment)
-   **Express.js** (Web framework)
-   **Mongoose** (MongoDB ODM)
-   **JSON Web Tokens (JWT)** (Authentication)

### Database

-   **MongoDB** (NoSQL database)

### Testing Tools

-   **Postman** (API testing)
-   **Angular CLI** (Frontend testing and development)

* * * * *

Setup Instructions
------------------

### Prerequisites

1.  Install **Node.js** and **npm**.
2.  Install **MongoDB** and ensure it is running locally or accessible via a connection string.

### Steps

#### 1\. Clone the Repository
`git clone <repository-url>
cd travlr`

#### 2\. Install Dependencies

##### Backend
`npm install`

##### Frontend
`cd app_admin
npm install`

#### 3\. Set Up Environment Variables

Create a `.env` file in the root of the project:
`MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-secret-key>
PORT=3000`

#### 4\. Seed the Database (Optional)

Run the following script to seed initial data into the MongoDB database:
`node seed.js`

#### 5\. Start the Server
`npm start`

#### 6\. Start the Angular Frontend
`cd app_admin
ng serve`

#### 7\. Access the Application

-   **Frontend**: <http://localhost:4200>
-   **Backend API**: <http://localhost:3000>

* * * * *

Screenshots
-----------

### Customer-Facing Website

1.  **Home Page**\
    <img width="1900" height="1020" alt="image" src="https://github.com/user-attachments/assets/b16d7116-a442-4d05-b815-35f6be9b1e71" />

2.  **Trip Details**\
    <img width="1910" height="1003" alt="image" src="https://github.com/user-attachments/assets/379f0ae5-35fe-4bc3-a6be-ca68c5f8d95f" />


### Admin Interface

1.  **Login Page**\
    <img width="1913" height="1003" alt="image" src="https://github.com/user-attachments/assets/32e585de-7749-4fc5-8785-6e2d19fe446a" />

2.  **Admin Dashboard**\
    <img width="1907" height="1004" alt="image" src="https://github.com/user-attachments/assets/7a7e0b6f-8274-4084-9d20-1608186f5f63" />

3.  **Admin Travel View**\
    <img width="1921" height="1005" alt="image" src="https://github.com/user-attachments/assets/7bf712b8-522d-4807-b403-be0afc28d32f" />

4. **Admin View**
    <img width="1920" height="1004" alt="image" src="https://github.com/user-attachments/assets/e559996f-921e-4721-9870-77009985f3c3" />

5. **Page/Functionality Not Yet Created**
   <img width="1919" height="1004" alt="image" src="https://github.com/user-attachments/assets/eb563a97-3ca3-4373-b1f0-8d68a47d59b7" />

### Postman Test

1. **GET Trip**
   <img width="1354" height="929" alt="image" src="https://github.com/user-attachments/assets/8c14da2d-9f31-4849-8751-1bcb8db1fcc3" />
   <img width="1282" height="804" alt="image" src="https://github.com/user-attachments/assets/851fbf49-b034-4ded-bc5d-66020519abdd" />


2. **POST Register** (creates admin and provide JWT token (use token for authorization) )
   <img width="1790" height="972" alt="image" src="https://github.com/user-attachments/assets/e7232b4b-242a-4787-8b24-a9ff0633aee3" />
   **POST Trips** (creates a new object)
   <img width="1803" height="969" alt="image" src="https://github.com/user-attachments/assets/c249d04d-bf81-4f84-90a3-f7f7214aa22f" />


4. **PUT** (update a field/object)
   <img width="1893" height="1010" alt="image" src="https://github.com/user-attachments/assets/35af7353-ea42-4d29-8799-0f64873314a2" />


5. **DELETE Trip** (Should return 204( content not found ))
   <img width="1797" height="974" alt="image" src="https://github.com/user-attachments/assets/459a0995-499c-4c62-9129-e2e1168dbfe5" />


### NPM Console; Successful GET, PUT, POST, DELETE

  <img width="983" height="514" alt="image" src="https://github.com/user-attachments/assets/9fce065a-35ca-4356-ad02-35645d09dea5" />



* * * * *

API Documentation
-----------------

### Endpoints

#### User Authentication

-   **POST /api/login**: Authenticate admin users and retrieve a JWT.

#### Trips

-   **GET /api/trips**: Retrieve all trips (requires JWT).
-   **POST /api/trips**: Add a new trip (requires JWT).
-   **PUT /api/trips/:id**: Update a trip by ID (requires JWT).
-   **DELETE /api/trips/:id**: Delete a trip by ID (requires JWT).

### Testing the API

1.  Use **Postman** or a similar tool.
2.  Authenticate using:
    -   **Email**: `testuser@example.com`
    -   **Password**: `password123`
3.  Include the JWT in the `Authorization` header for protected routes:
`Authorization: Bearer <your-jwt-token>`

* * * * *

Testing
-------

### Backend

-   Test RESTful API routes using Postman:
    -   Test positive cases (e.g., valid JWT, correct data).
    -   Test negative cases (e.g., invalid JWT, missing fields).

### Frontend

-   Manually test:
    -   Admin login/logout functionality.
    -   CRUD operations for trips (Add, Update, Delete).
    -   Ensure customer-facing pages display trips dynamically from the database.

* * * * *

Acknowledgments
---------------

This project was completed as part of **CS 465: Full Stack Development** at **Southern New Hampshire University**. Special thanks to the instructors, especially Prof. Wesley Dupeire, and course materials for guidance throughout the project.
