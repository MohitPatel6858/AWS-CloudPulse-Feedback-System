# ☁️ AWS CloudPulse – Smart Feedback Management System

A modern **Serverless Feedback Management System** built using AWS Cloud services. Users can submit feedback through a responsive web interface, store it securely in Amazon DynamoDB, receive email notifications using Amazon SNS, and view feedback history.

---

## 📌 Project Overview

CloudPulse is a cloud-based feedback management application developed using a **Serverless Architecture**.

The application allows users to:

- 📝 Submit feedback
- ⭐ Give ratings
- 📂 Select feedback category
- 📧 Receive email notifications
- 📊 View feedback history
- 🌙 Switch between Dark and Light mode

---

# 🏗️ Architecture

![Architecture](images/architecture.png)

---

# 🚀 Live Demo

**Website:**  
Add your S3 Website URL here

Example:

http://your-bucket-name.s3-website.ap-south-1.amazonaws.com

---

# 📸 Project Screenshots

## 🏠 Home Page

![Home](images/homepage.png)

---

## ✅ Feedback Submitted

![Feedback Submitted](images/feedback-submitted.png)

---

## 📋 Feedback History

![History](images/history.png)

---

## 🌙 Dark Theme

![Dark Theme](images/dark-theme.png)

---

# ☁️ AWS Services Used

## Amazon S3

- Hosts the frontend website
- Stores HTML, CSS and JavaScript files
- Static Website Hosting enabled

Screenshot:

![S3](images/s3-hosting.png)

---

## Amazon API Gateway

- Receives HTTP requests
- Routes requests to AWS Lambda
- Exposes REST APIs

Routes:

- POST /submit-feedback
- GET /feedback

Screenshot:

![API Gateway](images/api-gateway.png)

---

## AWS Lambda

Two Lambda Functions:

### SubmitFeedback

Responsibilities

- Receive POST request
- Validate data
- Generate Feedback ID
- Add Timestamp
- Store data in DynamoDB
- Publish notification to SNS

### GetFeedback

Responsibilities

- Read feedback from DynamoDB
- Return feedback history

Screenshot:

![Lambda](images/lambda.png)

---

## Amazon DynamoDB

NoSQL database used for storing feedback.

Table Name:

FeedbackTable

Screenshot:

![DynamoDB](images/dynamodb.png)

---

## Amazon SNS

Simple Notification Service used for Email Notifications.

Whenever new feedback is submitted, an email is automatically sent.

Screenshot:

![SNS](images/sns-email.png)

---

## Amazon CloudWatch

Used for:

- Monitoring Lambda
- Error Logging
- Debugging
- Execution Logs

Screenshot:

![CloudWatch](images/cloudwatch.png)

---

## AWS IAM

Used for secure permission management.

Permissions provided:

- Lambda → DynamoDB
- Lambda → SNS
- CloudWatch Logs

---

# 🔄 Project Workflow

```text
User
 │
 ▼
Frontend (HTML/CSS/JavaScript)
 │
 ▼
API Gateway
 │
 ▼
AWS Lambda
 │
 ├────────► DynamoDB
 │
 ├────────► SNS Email
 │
 └────────► CloudWatch Logs
 │
 ▼
Response
 │
 ▼
Frontend Updates History
```

---

# 💻 Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### AWS Services

- Amazon S3
- API Gateway
- AWS Lambda
- Amazon DynamoDB
- Amazon SNS
- Amazon CloudWatch
- AWS IAM

---

# 📂 Project Structure

```
AWS-CloudPulse-Feedback-System
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── assets/
│
└── images/
    ├── homepage.png
    ├── feedback-submitted.png
    ├── history.png
    ├── dark-theme.png
    ├── architecture.png
    ├── dynamodb.png
    ├── lambda.png
    ├── api-gateway.png
    ├── sns-email.png
    ├── cloudwatch.png
    └── s3-hosting.png
```

---

# ✨ Features

- Responsive User Interface
- Feedback Submission
- Feedback History
- Search Feedback
- Pagination
- Category Statistics
- Dark / Light Theme
- Email Notification
- Cloud Hosted
- Serverless Architecture

---

# 🎯 Learning Outcomes

Through this project I learned:

- Static Website Hosting using Amazon S3
- Building Serverless Applications
- Creating REST APIs using API Gateway
- Backend Development using AWS Lambda
- Working with Amazon DynamoDB
- Sending Email Notifications using SNS
- Monitoring with CloudWatch
- Managing Permissions using IAM
- Integrating AWS Services

---

# 👨‍💻 Developed By

**Mohit Patel**

B.Tech AIML Student

AWS Cloud Learner

GitHub: https://github.com/MohitPatel6858

---

# ⭐ If you like this project

Please give this repository a ⭐ on GitHub.