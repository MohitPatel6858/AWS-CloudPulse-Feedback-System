# ☁️ CloudPulse – Smart Feedback Management System

<p align="center">

![AWS](https://img.shields.io/badge/AWS-Serverless-orange?logo=amazonaws)
![Amazon S3](https://img.shields.io/badge/Amazon-S3-569A31?logo=amazons3)
![AWS Lambda](https://img.shields.io/badge/AWS-Lambda-FF9900?logo=awslambda)
![API Gateway](https://img.shields.io/badge/API-Gateway-7B42BC)
![Amazon DynamoDB](https://img.shields.io/badge/Amazon-DynamoDB-4053D6?logo=amazondynamodb)
![Amazon SNS](https://img.shields.io/badge/Amazon-SNS-FF4F8B)
![CloudWatch](https://img.shields.io/badge/Amazon-CloudWatch-FF9900)
![HTML5](https://img.shields.io/badge/HTML-5-E34F26?logo=html5)
![CSS3](https://img.shields.io/badge/CSS-3-1572B6?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Completed-success)

</p>

---

## 📌 Project Overview

CloudPulse is a **Serverless Feedback Management System** developed using **AWS Cloud Services**.

The application enables users to submit feedback through a modern web interface, securely stores the data in Amazon DynamoDB, sends email notifications using Amazon SNS, and displays submitted feedback history using REST APIs powered by AWS Lambda.

This project demonstrates how multiple AWS services can be integrated to build a scalable, cost-effective, and fully serverless web application.

---

# 🚀 Live Demo

### 🌐 Website

[![Live Demo](https://img.shields.io/badge/🚀-Live%20Demo-success?style=for-the-badge)](http://cloud-feedback-project.s3-website.ap-south-1.amazonaws.com)

---

# 🏗️ AWS Architecture

<img src="https://github.com/user-attachments/assets/5cce06c1-7953-4272-8983-39edfc34608e" width="100%">

---

# ✨ Features

- 📝 Submit Feedback
- ⭐ Rating System
- 📂 Category Selection
- 📋 Feedback History
- 🔍 Search Feedback
- 📄 Pagination
- 🌙 Dark / Light Theme
- 📧 Automatic Email Notification
- ☁️ Fully Serverless
- ⚡ REST API Integration
- 📊 Cloud Monitoring

---

# 📸 Application Screenshots

## 🏠 Home Page

<img src="https://github.com/user-attachments/assets/222d7601-7fcc-4bda-9489-684c615d2b33">

---

## 🌙 Dark Theme

<img src="https://github.com/user-attachments/assets/88be6d1d-fea1-4399-add5-dd3d5ac6cf6a">

---

## ✅ Feedback Submitted

<img src="https://github.com/user-attachments/assets/91a9e21c-d8a7-40a5-a5fc-a735580c6425">

---

## 📋 Feedback History

<img src="https://github.com/user-attachments/assets/b3d8a792-ba8a-4b98-a1dc-7405e04634f7">

---

# ☁️ AWS Services Used

| Service | Purpose |
|---------|---------|
| Amazon S3 | Static Website Hosting |
| Amazon API Gateway | REST API Communication |
| AWS Lambda | Backend Logic |
| Amazon DynamoDB | Feedback Storage |
| Amazon SNS | Email Notification |
| Amazon CloudWatch | Monitoring & Logging |
| AWS IAM | Permission Management |

---

# 🌐 Amazon S3

The frontend is deployed using **Amazon S3 Static Website Hosting**, providing a highly available and cost-effective hosting solution.

<img src="https://github.com/user-attachments/assets/d0847347-d99a-427b-9d28-8a42319cda94">

---

# 🚪 Amazon API Gateway

API Gateway acts as the entry point for the application and exposes REST APIs.

### REST APIs

- POST `/submit-feedback`
- GET `/feedback`

<img src="https://github.com/user-attachments/assets/298a2741-7c89-4ead-986b-04c4c1404d4b">

---

# ⚡ AWS Lambda

## SubmitFeedback Lambda

Responsibilities

- Validate User Input
- Generate Feedback ID
- Generate Timestamp
- Store Feedback
- Publish SNS Notification
- Return Success Response

<img src="https://github.com/user-attachments/assets/263b1210-02ce-4223-93f4-544c45e02da3">

---

## GetFeedback Lambda

Responsibilities

- Read Feedback Records
- Return JSON Data
- Display Feedback History

<img src="https://github.com/user-attachments/assets/6f853779-fc65-40d0-ae5a-804bbcb6d51f">

---

# 🗄️ Amazon DynamoDB

Amazon DynamoDB stores all user feedback in a NoSQL database.

### Table Name

```
FeedbackTable
```

<img src="https://github.com/user-attachments/assets/c50858a3-5cff-4e75-9b90-923006cb21ed">

---

# 📧 Amazon SNS

Whenever feedback is submitted, Amazon SNS automatically sends an email notification.

<img src="https://github.com/user-attachments/assets/d5107405-b7ce-4697-af16-af069f133c2e">

---

# 📊 Amazon CloudWatch

Amazon CloudWatch monitors Lambda execution and stores logs for debugging and application monitoring.

<img src="https://github.com/user-attachments/assets/80532550-9ec5-4229-ba22-39d8e0dfaf45">

---

# 🔄 Project Workflow

```text
User

↓

Frontend (Amazon S3)

↓

Amazon API Gateway

↓

AWS Lambda

├────────► Amazon DynamoDB
│
├────────► Amazon SNS
│
└────────► Amazon CloudWatch

↓

Response Returned

↓

Feedback History Displayed
```

---

# 💻 Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### AWS Cloud

- Amazon S3
- API Gateway
- AWS Lambda
- Amazon DynamoDB
- Amazon SNS
- Amazon CloudWatch
- AWS IAM

---

# 📚 Learning Outcomes

This project helped me gain practical experience in:

- AWS Serverless Architecture
- Static Website Hosting
- REST API Development
- AWS Lambda
- Amazon DynamoDB
- Amazon SNS
- Amazon CloudWatch
- IAM Roles & Policies
- Cloud Application Deployment
- AWS Service Integration

---

# 🚀 Future Improvements

- User Authentication (Amazon Cognito)
- Admin Dashboard
- Analytics Dashboard
- Charts & Reports
- CSV / PDF Export
- Mobile Responsive Improvements
- Feedback Filtering
- User Profile Management

---

# 👨‍💻 Developer

## Mohit Patel

**B.Tech – Artificial Intelligence & Machine Learning**

AWS Cloud | Java | Web Development

### Connect with Me

- GitHub: https://github.com/MohitPatel6858

---

# ⭐ Show Your Support

If you found this project useful or interesting, please consider giving this repository a ⭐ on GitHub.

Your support motivates me to build more AWS Cloud Projects.

---

## 📜 License

This project is developed for educational purposes and learning AWS Serverless technologies.
