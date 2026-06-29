# BarberHub

BarberHub is a premium, real-time web platform engineered to eliminate scheduling friction, optimize salon throughput, and coordinate seamless booking parameters between barbershop owners and clients. Built around a dark corporate aesthetic, the platform features precise time-slot splitting engines, a dual-interface terminal layout, and localized state persistence layers.

---

## 🛠️ Technology Stack & Dependencies

### Core Frameworks
*   **Frontend Architecture:** React.js (Vite environment built with TypeScript/JavaScript compatibility layers)
*   **Backend Server:** Node.js with Express.js REST APIs
*   **Database Engine:** MongoDB (NoSQL Document Store Object-Data Modeling via Mongoose)

### Key Libraries Used
*   **Styling & Components:** Tailwind CSS v4 (Using compiler `@tailwindcss/vite` integration), Google Fonts Poppins integration.
*   **HTTP Client Communications:** Axios (Configured with dynamic application bearer token injections for authorization headers).
*   **Client-Side Routing Framework:** React Router DOM (`useNavigate`, `Link` parameters for seamless component mapping).

---

## 🚀 Core Engine Features

*   **Dynamic Dual-Dashboard Interface:** Personalized multi-user workspace architectures tailored explicitly for Shop Owners and System Customers.
*   **Smart Time-Slot Dividing Engine:** Algorithmic logic preventing resource overlapping. Automatically blocks sequential timeline hourly chunks matching customized service duration aggregates.
*   **Interactive Checkout Receipt Matrix:** Live parameter tracking displaying cumulative service bill summaries before database submission.
*   **Same-Day Cancellation Enforcement:** Embedded platform restriction framework tracking real-time dates and dynamically applying a `50 PKR` fine parameter configuration to local profiles if cancelled on the current schedule date.
*   **Live Background Notification Transmissions:** Native server routing pipelines displaying background execution activity logs directly onto the client viewport.

---

## 📂 Database Collection Structures

Below is the schemas layout architecture utilized within the MongoDB cluster:

### `users` / `auth` Collection
```json
{
  "_id": "ObjectId",
  "name": "String",
  "email": "String (Unique)",
  "password": "String (Hashed/Bcrypt)",
  "role": "String ['Customer', 'Owner']"
}

shops Collection

{
  "_id": "ObjectId",
  "ownerId": "ObjectId (Ref: users)",
  "shopName": "String",
  "location": "String"
}

services Collection

{
  "_id": "ObjectId",
  "shopId": "ObjectId (Ref: shops)",
  "name": "String",
  "price": "Number (PKR Value)",
  "timeTaken": "String (e.g., '30 mins', '45 mins')"
}

appointments Collection

{
  "_id": "ObjectId",
  "customerId": "ObjectId (Ref: users)",
  "ownerId": "ObjectId (Ref: shops)",
  "shopName": "String",
  "serviceName": "String (Concatenated Multi-Services Cluster)",
  "price": "Number (Total Bill Amount + Pending Fine Balance)",
  "date": "String (YYYY-MM-DD)",
  "timeSlot": "String (e.g., '02:00 PM')",
  "status": "String ['Pending', 'Confirmed', 'Completed', 'Cancelled']"
}

notifications Collection

{
  "_id": "ObjectId",
  "recipientId": "ObjectId (Ref: users)",
  "message": "String",
  "createdAt": "Date"
}

.env file: 

# Backend Server Configuration Port
PORT=5000

# MongoDB Deployment Cluster URI
MONGO_URI=mongodb://localhost:27017/barberhub

# JWT Authentication Encryption Key Structure
JWT_SECRET=your_ultra_secure_corporate_json_web_token_secret_key_string

