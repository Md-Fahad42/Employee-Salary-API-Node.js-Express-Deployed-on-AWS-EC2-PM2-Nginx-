# Employee Salary API – Node.js & Express (Deployed on AWS EC2 + PM2 + Nginx)

This is a simple REST API built using **Node.js and Express** that returns employee details (ID, name, salary).  
The project is deployed on an AWS EC2 Linux instance using **PM2** for process management and **Nginx** as a reverse proxy for production.

---

## 🚀 Features
- REST API returning JSON data  
- Node.js + Express backend  
- PM2 used for auto-restart and 24/7 uptime  
- Nginx reverse proxy for production-grade deployment  
- Easy to extend (CRUD operations, database integration)  
- Lightweight and beginner-friendly  

---

## 📦 Dependencies

### **Main Dependencies**
| Package | Use |
|--------|------|
| **express** | API routing and handling HTTP requests |
| **nodemon** (dev) | Auto-restarts server during development |
| **pm2** (global) | Keeps Node app running forever in production |


---

## 📝 API Endpoint

### **GET /**  
Returns JSON list of employees.

Example Response:
```json
[
  { "id": 1, "name": "Fahad", "salary": 30000 },
  { "id": 2, "name": "Ali", "salary": 35000 },
  { "id": 3, "name": "Farzeen", "salary": 40000 },
  { "id": 4, "name": "Diksha", "salary": 25000 }
]

<h3>Project Link</h3>
---> http://13.51.56.185

