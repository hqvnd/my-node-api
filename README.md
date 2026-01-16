# Blog Management Application

**Node.js & MongoDB Atlas**

## 1. Project Overview

This project is a **Blog Management Application** developed using **Node.js** as the backend runtime environment and **MongoDB Atlas** as a cloud-based database service.
The application allows users to retrieve blog data from a remote database through RESTful API endpoints.

The main goal of this project is to demonstrate:

* Backend development using Node.js
* Cloud database integration with MongoDB Atlas
* Proper database connection handling
* Error handling and API response management

---

## 2. Technologies Used

* **Node.js** – Server-side JavaScript runtime
* **Express.js** – Web framework for building REST APIs
* **MongoDB Atlas** – Cloud-hosted NoSQL database
* **Mongoose** – ODM (Object Data Modeling) library for MongoDB
* **dotenv** – Environment variable management

---

## 3. Application Architecture

The application follows a simple backend architecture:

1. Client sends an HTTP request to the API
2. Express.js handles routing
3. Mongoose communicates with MongoDB Atlas
4. Data is retrieved from the database
5. Server sends a JSON response back to the client

---

## 4. MongoDB Atlas Configuration

### 4.1 Database Setup

MongoDB Atlas is used as a cloud database provider. The following steps were completed:

* A cluster was created in MongoDB Atlas
* A database user was configured with read/write permissions
* IP access was enabled using `0.0.0.0/0` for development purposes

### 4.2 Connection String

The application connects to MongoDB Atlas using a connection URI:

```
mongodb+srv://<username>:<password>@cluster0.mongodb.net/<database_name>
```

For security reasons, the connection string is stored in an environment variable.

---

## 5. Environment Variables

The project uses environment variables to protect sensitive data.

Example `.env` file:

```
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/blogs_db
PORT=3000
```

These variables are loaded using the `dotenv` package.

---

## 6. Database Connection (Node.js)

MongoDB is connected using Mongoose:

```js
import mongoose from "mongoose";

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.error("MongoDB connection error:", err));
```

---

## 7. API Endpoints

### 1. Create a Blog Post

**POST** `/blogs`
Creates a new blog entry.

**Request Body (JSON):**

```json
{
  "title": "Blog title",
  "body": "Blog content",
  "author": "Author name"
}
```

**Responses:**

* `201 Created` – Blog created successfully
* `400 Bad Request` – Title or body missing
* `500 Internal Server Error`

---

### 2. Get All Blog Posts

**GET** `/blogs`
Retrieves all blog posts (sorted by newest first).

**Responses:**

* `200 OK` – Returns an array of blogs
* `500 Internal Server Error` – Failed to fetch blogs

---

### 3. Get a Single Blog Post

**GET** `/blogs/:id`
Retrieves a specific blog post by ID.

**URL Parameters:**

* `id` – Blog ID (MongoDB ObjectId)

**Responses:**

* `200 OK` – Blog found
* `404 Not Found` – Blog not found
* `500 Internal Server Error` – Invalid ID or server error

---

### 4. Update a Blog Post

**PUT** `/blogs/:id`
Updates an existing blog post.

**Request Body (JSON):**

```json
{
  "title": "Updated title",
  "body": "Updated content",
  "author": "Updated author"
}
```

**Responses:**

* `200 OK` – Blog updated successfully
* `404 Not Found` – Blog not found
* `500 Internal Server Error`

---

### 5. Delete a Blog Post

**DELETE** `/blogs/:id`
Deletes a blog post by ID.

**Responses:**

* `200 OK` – Blog deleted successfully
* `404 Not Found` – Blog not found
* `500 Internal Server Error`

---

## 8. Error Handling

The application includes proper error handling for:

* Database connection failures
* Invalid requests
* Server-side exceptions

Errors are logged on the server and returned as JSON responses to the client.

---

## 9. How to Run the Project

### 9.1 Install Dependencies

```bash
npm install ...
```

### 9.2 Set Environment Variables

```bash
export MONGO_URI="your_mongodb_atlas_uri"
```

### 9.3 Start the Application

```bash
node server.js
```

---

## 10. Conclusion

This Assignment demonstrates the integration of **Node.js** with **MongoDB Atlas** to build a scalable and cloud-ready backend application.
