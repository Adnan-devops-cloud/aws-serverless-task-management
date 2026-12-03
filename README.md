# aws-serverless-task-management
:Serverless Task Management application built with AWS S3, API Gateway, Lambda and DynamoDB.

Task Management App

A simple serverless task management application built while learning AWS and Cloud/DevOps concepts.

What I Built

This project is a small web application where users can:

- Add a task
- View saved tasks
- Mark a task as completed
- Delete a task

The main goal of the project was to understand how a frontend application can communicate with a serverless backend and database on AWS.

AWS Architecture

Browser
   ↓
Amazon S3
   ↓
API Gateway
   ↓
AWS Lambda
   ↓
DynamoDB

AWS Services

Amazon S3
Used to host the static frontend files.

Amazon API Gateway
Receives HTTP requests from the frontend and sends them to Lambda.

AWS Lambda
Contains the Python backend logic for handling tasks.

Amazon DynamoDB
Stores the task information.

API Operations

Add Task

POST /tasks

Creates a new task.

Get Tasks

GET /tasks

Returns the tasks stored in DynamoDB.

Complete Task

PUT /tasks/{USERID}

Updates a task and marks it as completed.

Delete Task

DELETE /tasks/{USERID}

Removes the task from DynamoDB.

Project Files

├── index.html
├── style.css
├── app.js
└── README.md

How The Application Works

When a user adds a task, the browser sends a request to API Gateway.

API Gateway triggers the Lambda function. Lambda then performs the required operation on DynamoDB.

The response is sent back to the browser and the task list is updated.

The same flow is used for completing and deleting tasks.

Database

DynamoDB table:

TaskManagementDB

Primary key:

USERID

A task contains information such as:

USERID
title
completed
createdAt

What I Practiced

While building this project, I worked with:

- AWS S3
- API Gateway
- Lambda
- DynamoDB
- CORS
- IAM permissions
- HTTP methods
- CRUD operations
- Connecting a frontend to AWS services
- Debugging AWS configuration and backend errors

Current Status

The application is working end-to-end.

I tested adding, displaying, completing, and deleting tasks through the browser.

Next Improvements

Some things I would like to add later:

- User authentication
- Better UI
- Task editing
- Due dates
- Task categories
- Better error handling
- Infrastructure as Code using Terraform

Author

Mohammad Adnan

BSc Computer Science Student
Learning Cloud & DevOps