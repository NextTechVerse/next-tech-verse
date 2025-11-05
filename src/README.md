# Deployment Guide for NextTechVerse React App

This guide will help you deploy the NextTechVerse React app using Docker Compose, including backend (FastAPI), frontend (React), and MongoDB services.

---

## Prerequisites
- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) installed on your server (e.g., AWS EC2)
- Git installed
- Access to your GitHub repository
- (Optional) Domain name pointing to your server's public IP

---

## 1. Clone the Repository
```
git clone https://github.com/NextTechVerse/next-tech-verse.git
cd next-tech-verse/project
```

---

## 2. Configure Environment Variables
- Edit `docker-compose.yml` if you want to change any secrets or environment variables (e.g., `SECRET_KEY`, `MONGODB_URL`, `VITE_API_URL`).

---

## 3. Build and Start the Services
```
docker-compose up --build -d
```
- This command will build and start three services:
  - **mongodb**: MongoDB database
  - **backend**: FastAPI backend (on port 8000)
  - **frontend**: React app served via Nginx (on port 80)

---

## 4. Access the Application
- Open your browser and go to `http://<your-server-ip>`
- The React app should be live.

---

## 5. Stopping the Services
To stop all services:
```
docker-compose down
```

---

## 6. Updating the App
If you make changes to the code:
```
git pull
# Then rebuild and restart
docker-compose up --build -d
```

---

## 7. (Optional) Point Your Domain
- Go to your domain registrar and set an **A Record** to your server's public IP.
- Wait for DNS propagation, then access your app via your domain.

---

## 8. Troubleshooting
- Check logs with:
  - `docker-compose logs frontend`
  - `docker-compose logs backend`
  - `docker-compose logs mongodb`
- Make sure ports 80 and 8000 are open in your server's firewall/security group.

---

## 9. Useful Docker Commands
- Restart a service: `docker-compose restart <service-name>`
- View running containers: `docker ps`
- Remove all containers: `docker-compose down`

---

## 10. Security Notes
- Change the default MongoDB password and `SECRET_KEY` before deploying to production.
- Use HTTPS in production (set up SSL with Nginx or a reverse proxy).

---

**Enjoy your deployed NextTechVerse app!**
