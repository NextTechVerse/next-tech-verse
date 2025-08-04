# Security Configuration for Production

## 1. Environment Variables
Create a secure .env file with:
```
MONGODB_URL=mongodb://username:password@host:port/database
SECRET_KEY=generate-a-32-character-random-string
ACCESS_TOKEN_EXPIRE_MINUTES=60
CORS_ORIGINS=https://your-domain.com
```

## 2. MongoDB Security
- Enable authentication
- Use a strong password
- Limit network access
- Regular backups

## 3. FastAPI Security Updates
- Use HTTPS only
- Implement rate limiting
- Validate all inputs
- Use secure headers

## 4. Server Security
- Keep system updated
- Use firewall (ufw)
- Disable root SSH login
- Use SSH keys instead of passwords

## 5. SSL/TLS
- Use Let's Encrypt certificates
- Force HTTPS redirects
- Set HSTS headers
