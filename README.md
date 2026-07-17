# ☁️ AWS CloudPulse – Smart Feedback Management System

A modern **Serverless Feedback Management System** built using AWS Cloud Services. This application allows users to submit feedback through a responsive web interface, stores it securely in Amazon DynamoDB, sends email notifications using Amazon SNS, and displays submitted feedback history.

---

## 📌 Project Overview

CloudPulse is a cloud-based feedback management system developed using a **Serverless Architecture**.

### Features

- 📝 Submit Feedback
- ⭐ Rating System
- 📂 Feedback Categories
- 📧 Email Notification using Amazon SNS
- 📋 Feedback History
- 🔍 Search Feedback
- 📄 Pagination
- 🌙 Dark / Light Theme
- ☁️ Fully Serverless Architecture

---

# 🏗️ Architecture

```
User
   │
   ▼
Frontend (HTML, CSS, JavaScript)
   │
   ▼
Amazon API Gateway
   │
   ▼
AWS Lambda
   │
 ┌─┴───────────────┐
 ▼                 ▼
Amazon DynamoDB   Amazon SNS
        │
        ▼
 Amazon CloudWatch
```

---

# 🚀 AWS Services Used

| Service | Purpose |
|----------|---------|
| Amazon S3 | Static Website Hosting |
| API Gateway | REST API Creation |
| AWS Lambda | Backend Logic |
| Amazon DynamoDB | Store Feedback Data |
| Amazon SNS | Email Notification |
| Amazon CloudWatch | Logging & Monitoring |
| AWS IAM | Permission Management |

---

# 📸 Project Screenshots

## 🏠 Home Page

<img width="500" src="https://github.com/user-attachments/assets/acd6e844-acbc-4e42-96c6-e3d240f2bb13">

---

## ✅ Feedback Submitted Successfully

<img src="https://github.com/user-attachments/assets/ddf54a35-d469-4a1f-9101-f50b3071d496">

---

## 📋 Feedback History

<img width="700" src="https://github.com/user-attachments/assets/f4b4797a-a87c-4a05-9eeb-efb74e0f5ddc">

---

## 🌙 Dark Theme

<img src="https://github.com/user-attachments/assets/a535d966-e375-4cd2-964d-447859aa7d0f">

---

# ☁️ Amazon API Gateway

Created two REST APIs:

- **POST /submit-feedback**
- **GET /feedback**

<img src="https://github.com/user-attachments/assets/a4628b2c-7960-45c6-a2e9-8ecfa35d19b2">

---

# ⚡ AWS Lambda Functions

### SubmitFeedback Lambda

- Receives POST requests
- Validates user input
- Generates Feedback ID
- Stores data in DynamoDB
- Sends SNS Email
- Returns Success Response

<img width="450" src="https://github.com/user-attachments/assets/a52d9758-8267-4ca5-ab95-9a6f2269817a">

---

### GetFeedback Lambda

- Retrieves all feedback from DynamoDB
- Returns JSON response to frontend

<img width="450" src="https://github.com/user-attachments/assets/86e8e8f8-4220-4094-adb4-f3eb26523173">

---

# 🗄️ Amazon DynamoDB

Database used for storing user feedback.

**Table Name**

```
FeedbackTable
```

<img src="https://github.com/user-attachments/assets/d845e246-cb7d-49d0-aa45-e22097f36d7b">

---

# 📧 Amazon SNS

Whenever a user submits feedback, Amazon SNS automatically sends an Email Notification.

<img src="https://github.com/user-attachments/assets/04588139-ecad-4360-9340-dd0d35b88d84">

---

# 📈 Amazon CloudWatch

CloudWatch records Lambda execution logs and helps monitor application performance.

<img src="https://github.com/user-attachments/assets/e346f448-df26-4135-8b75-43ee87b51e59">

---

# 🌐 Amazon S3 Static Website Hosting

Frontend hosted using Amazon S3 Static Website Hosting.

<img src="https://github.com/user-attachments/assets/e04bd3ce-992d-449a-8cb8-f6e44a1ada11">

---

# 🔄 Project Workflow

```
User
   │
   ▼
Frontend (HTML, CSS, JavaScript)
   │
POST / GET Request
   │
   ▼
Amazon API Gateway
   │
   ▼
AWS Lambda
   │
   ├────────► Amazon DynamoDB
   ├────────► Amazon SNS
   └────────► Amazon CloudWatch
   │
   ▼
Response Returned to Frontend
```

---

# 💻 Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### AWS Cloud Services

- Amazon S3
- API Gateway
- AWS Lambda
- Amazon DynamoDB
- Amazon SNS
- Amazon CloudWatch
- AWS IAM

---

# ✨ Key Features

- Responsive UI
- Serverless Architecture
- REST API Integration
- Email Notifications
- Feedback History
- Search Functionality
- Pagination
- Dark / Light Mode
- Cloud Hosted Application

---

# 📚 Learning Outcomes

This project helped me learn:

- Static Website Hosting using Amazon S3
- Serverless Computing with AWS Lambda
- REST API Development using API Gateway
- NoSQL Database using DynamoDB
- Email Notifications with Amazon SNS
- Monitoring using CloudWatch
- IAM Roles & Permissions
- Integration of Multiple AWS Services

---

# 👨‍💻 Developer

**Mohit Patel**

B.Tech (Artificial Intelligence & Machine Learning)

AWS Cloud Learner

GitHub: **https://github.com/MohitPatel6858**

---

# ⭐ Support

If you found this project useful, please consider giving this repository a ⭐ on GitHub.
