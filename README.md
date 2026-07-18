# ☁️ CloudPulse – Smart Feedback Management System

<p align="center">

![AWS](https://img.shields.io/badge/AWS-Serverless-orange?logo=amazonaws)
![Amazon S3](https://img.shields.io/badge/Amazon-S3-569A31?logo=amazons3)
![AWS Lambda](https://img.shields.io/badge/AWS-Lambda-FF9900?logo=awslambda)
![API Gateway](https://img.shields.io/badge/API-Gateway-blue)
![Amazon DynamoDB](https://img.shields.io/badge/Amazon-DynamoDB-4053D6?logo=amazondynamodb)
![Amazon SNS](https://img.shields.io/badge/Amazon-SNS-FF4F8B)
![CloudWatch](https://img.shields.io/badge/Amazon-CloudWatch-FF9900)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

</p>

A modern **Serverless Feedback Management System** built using **AWS Cloud Services**. Users can submit feedback, store it securely in **Amazon DynamoDB**, receive email notifications through **Amazon SNS**, and view feedback history using REST APIs powered by **AWS Lambda**.

---

# 🌐 Live Demo

### Website

http://cloud-feedback-project.s3-website.ap-south-1.amazonaws.com

---

# 🏗️ AWS Architecture

<img src="https://github.com/user-attachments/assets/5cce06c1-7953-4272-8983-39edfc34608e">

---

# ✨ Features

- Submit Feedback
- Rating System
- Feedback Categories
- Feedback History
- Search Functionality
- Pagination
- Dark / Light Theme
- Email Notification
- Serverless Architecture
- REST API Integration

---

# 📸 Application Preview

## Home Page

<img src="https://github.com/user-attachments/assets/222d7601-7fcc-4bda-9489-684c615d2b33">

---

## Dark Theme

<img src="https://github.com/user-attachments/assets/88be6d1d-fea1-4399-add5-dd3d5ac6cf6a">

---

## Feedback Submitted

<img src="https://github.com/user-attachments/assets/91a9e21c-d8a7-40a5-a5fc-a735580c6425">

---

## Feedback History

<img src="https://github.com/user-attachments/assets/b3d8a792-ba8a-4b98-a1dc-7405e04634f7">

---

# ☁️ AWS Services

| Service | Purpose |
|----------|---------|
| Amazon S3 | Static Website Hosting |
| API Gateway | REST API |
| AWS Lambda | Backend Processing |
| Amazon DynamoDB | NoSQL Database |
| Amazon SNS | Email Notification |
| Amazon CloudWatch | Logs & Monitoring |
| AWS IAM | Permission Management |

---

# 📷 AWS Console

## Amazon S3

<img src="https://github.com/user-attachments/assets/d0847347-d99a-427b-9d28-8a42319cda94">

---

## API Gateway

<img src="https://github.com/user-attachments/assets/298a2741-7c89-4ead-986b-04c4c1404d4b">

---

## SubmitFeedback Lambda

<img src="https://github.com/user-attachments/assets/263b1210-02ce-4223-93f4-544c45e02da3">

---

## GetFeedback Lambda

<img src="https://github.com/user-attachments/assets/6f853779-fc65-40d0-ae5a-804bbcb6d51f">

---

## DynamoDB

<img src="https://github.com/user-attachments/assets/c50858a3-5cff-4e75-9b90-923006cb21ed">

---

## Amazon SNS

<img src="https://github.com/user-attachments/assets/d5107405-b7ce-4697-af16-af069f133c2e">

---

## CloudWatch

<img src="https://github.com/user-attachments/assets/80532550-9ec5-4229-ba22-39d8e0dfaf45">

---

# 🔄 Workflow

```text
User
   │
   ▼
Amazon S3 (Frontend)
   │
   ▼
API Gateway
   │
   ▼
AWS Lambda
   ├── Store Feedback → Amazon DynamoDB
   ├── Send Email → Amazon SNS
   └── Logs → Amazon CloudWatch
```

---

# 🛠️ Technology Stack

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

# 📂 Project Structure

```text
CloudPulse-Feedback-System
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
└── lambda/
    ├── SubmitFeedback.py
    └── GetFeedback.py
```

---

# 📚 What I Learned

- AWS Serverless Architecture
- Amazon S3 Static Website Hosting
- REST APIs using API Gateway
- AWS Lambda Functions
- Amazon DynamoDB
- Amazon SNS
- Amazon CloudWatch
- IAM Roles & Policies
- Integrating Multiple AWS Services

---

# 👨‍💻 Developer

**Mohit Patel**

**B.Tech – Artificial Intelligence & Machine Learning**

AWS Cloud | Java | Web Development

GitHub: https://github.com/MohitPatel6858

---

⭐ **If you found this project useful, please give it a Star on GitHub!**
