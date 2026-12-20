# Gaura Real Estate CRM

Starter full-stack CRM for property listings, enquiries, follow-ups and visits.

## Stack
- Frontend: HTML, CSS, vanilla JavaScript
- Backend: Java 17+, Spring Boot 3.4, Spring Web, Spring Data JPA, Validation
- Database: MySQL
- Property photos/videos: this starter stores media URLs in the database. Add Cloudinary/S3 integration before production.

## Run locally
1. Install Java 17+ and MySQL 8.
2. Create database:
   ```sql
   CREATE DATABASE gaura_crm;
   ```
3. Edit `src/main/resources/application.properties` with your MySQL username/password.
4. Run from this folder:
   ```bash
   mvn spring-boot:run
   ```
5. Open `http://localhost:8080`

The frontend is served by Spring Boot from `src/main/resources/static`.

## Demo contact placeholders
Replace the sample phone/email/address in `index.html` with Gaura Real Estate's real business details.

## Important before production
- Add Spring Security login, roles and password hashing.
- Configure HTTPS and CORS only for trusted origins.
- Use managed MySQL or secure backups.
- Upload media to Cloudinary or S3; don't store large files on the application server.
- Add validation, audit logs, pagination and data privacy controls.
