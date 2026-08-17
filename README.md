# 🤖 Spring AI Ollama Chatbot

A simple AI chatbot built using **Spring Boot, Spring AI, Ollama, Llama 3.2, and React**.

This project demonstrates how to integrate a locally running Large Language Model (LLM) with a Spring Boot application using Spring AI.

## 🚀 Project Overview

This chatbot allows users to send questions from a React frontend and receive AI-generated responses from **Llama 3.2 running locally through Ollama**.

The main goal of this project is to understand the basics of integrating Generative AI into a Java Spring Boot application.

## 🛠️ Technologies Used

### Backend
- Java
- Spring Boot
- Spring AI
- Spring Web
- Ollama
- Llama 3.2

### Frontend
- React
- Vite
- JavaScript
- CSS

### AI
- Ollama
- Llama 3.2

## 🏗️ Architecture

```text
React Frontend
      |
      | HTTP Request
      ↓
Spring Boot REST API
      |
      ↓
Spring AI
      |
      ↓
Ollama
      |
      ↓
Llama 3.2
      |
      ↓
AI Response
      |
      ↓
React Frontend
