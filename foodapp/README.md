# 🍔 FoodApp — 3-Tier Food Ordering App (DevOps Practice)

A beginner-friendly food ordering application (Zomato/Swiggy-style) built to demonstrate **3-tier architecture** with Docker and Kubernetes.

```
┌─────────────────────────────────────────────────────┐
│                    3-TIER ARCHITECTURE               │
├─────────────┬──────────────────┬────────────────────┤
│  TIER 1     │    TIER 2        │    TIER 3          │
│  Frontend   │    Backend       │    Database        │
│  React+Vite │    Node+Express  │    MongoDB         │
│  Port: 3000 │    Port: 5000    │    Port: 27017     │
└─────────────┴──────────────────┴────────────────────┘
```

---

## 📁 Project Structure

```
foodapp/
├── frontend/                  # Tier 1 — React + Vite UI
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── RestaurantCard.jsx
│   │   │   ├── FoodCard.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Auth.jsx
│   │   │   └── Orders.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                   # Tier 2 — Node.js + Express API
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Food.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurants.js
│   │   ├── foods.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── config/
│   │   └── seed.js            # Sample data seeder
│   ├── server.js
│   ├── Dockerfile
│   └── package.json
│
├── k8s/                       # Kubernetes manifests
│   ├── 00-namespace.yaml
│   ├── 01-configmap.yaml
│   ├── 02-secret.yaml
│   ├── 03-mongo.yaml
│   ├── 04-backend.yaml
│   ├── 05-frontend.yaml
│   └── 06-ingress.yaml
│
├── docker-compose.yml
└── README.md
```

---

## 🚀 Quick Start — Local Development (No Docker)

### Prerequisites
- Node.js 18+
- MongoDB running locally

### 1. Start Backend
```bash
cd backend
npm install
# Edit .env: set MONGO_URI=mongodb://localhost:27017/foodapp
npm run dev
# API running at http://localhost:5000
```

### 2. Start Frontend
```bash
cd frontend
npm install
npm run dev
# UI running at http://localhost:5173
```

### 3. Test the API
```bash
# Health check
curl http://localhost:5000/health

# Get restaurants
curl http://localhost:5000/api/restaurants

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"123456"}'
```

---

## 🐳 Docker — Build & Run

### Option A: Docker Compose (Recommended for beginners)

```bash
# Clone / enter project directory
cd foodapp

# Build and start all 3 services
docker compose up --build

# Run in background (detached)
docker compose up --build -d

# View logs
docker compose logs -f

# Stop everything
docker compose down

# Stop and remove volumes (wipes database)
docker compose down -v
```

**Access the app:**
| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000      |
| Backend  | http://localhost:5000      |
| API docs | http://localhost:5000/health |

---

### Option B: Build Images Individually

```bash
# Build backend image
docker build -t foodapp-backend:latest ./backend

# Build frontend image
docker build -t foodapp-frontend:latest ./frontend

# Run MongoDB
docker run -d --name mongo \
  -p 27017:27017 \
  -v mongo-data:/data/db \
  mongo:7.0

# Run backend
docker run -d --name backend \
  -p 5000:5000 \
  --link mongo:mongo \
  -e MONGO_URI=mongodb://mongo:27017/foodapp \
  -e JWT_SECRET=mysecret \
  foodapp-backend:latest

# Run frontend
docker run -d --name frontend \
  -p 3000:80 \
  --link backend:backend \
  foodapp-frontend:latest
```

---

## ☸️ Kubernetes — Deploy to K8s

### Prerequisites
- `kubectl` installed
- A running cluster (Minikube, Kind, or cloud provider)
- Images pushed to a registry

### Step 1: Push Images to Docker Hub

```bash
# Login to Docker Hub
docker login

# Tag images (replace 'yourusername' with your Docker Hub username)
docker tag foodapp-backend:latest yourusername/foodapp-backend:latest
docker tag foodapp-frontend:latest yourusername/foodapp-frontend:latest

# Push images
docker push yourusername/foodapp-backend:latest
docker push yourusername/foodapp-frontend:latest
```

### Step 2: Update Image Names in YAML

Edit `k8s/04-backend.yaml` and `k8s/05-frontend.yaml`:
```yaml
# Change this line:
image: foodapp-backend:latest
# To:
image: yourusername/foodapp-backend:latest
```

### Step 3: Deploy to Kubernetes

```bash
# Apply all manifests in order
kubectl apply -f k8s/00-namespace.yaml
kubectl apply -f k8s/01-configmap.yaml
kubectl apply -f k8s/02-secret.yaml
kubectl apply -f k8s/03-mongo.yaml
kubectl apply -f k8s/04-backend.yaml
kubectl apply -f k8s/05-frontend.yaml
kubectl apply -f k8s/06-ingress.yaml

# OR apply everything at once
kubectl apply -f k8s/
```

### Step 4: Verify Deployment

```bash
# Check all resources in foodapp namespace
kubectl get all -n foodapp

# Check pod status
kubectl get pods -n foodapp

# Check pod logs
kubectl logs -n foodapp deployment/backend
kubectl logs -n foodapp deployment/frontend

# Describe a pod (useful for debugging)
kubectl describe pod -n foodapp -l app=backend

# Check services
kubectl get services -n foodapp

# Check ingress
kubectl get ingress -n foodapp
```

### Step 5: Access the App (Minikube)

```bash
# Get Minikube IP
minikube ip

# Enable ingress addon
minikube addons enable ingress

# Add to /etc/hosts (replace with your Minikube IP)
echo "192.168.49.2 foodapp.local" | sudo tee -a /etc/hosts

# OR use port-forward (quick access without ingress)
kubectl port-forward -n foodapp service/frontend-service 3000:80 &
kubectl port-forward -n foodapp service/backend-service 5000:5000 &

# Visit http://localhost:3000
```

### Useful kubectl Commands

```bash
# Scale deployment up/down
kubectl scale deployment backend -n foodapp --replicas=3

# Rolling update (after pushing new image)
kubectl rollout restart deployment/backend -n foodapp

# Check rollout status
kubectl rollout status deployment/backend -n foodapp

# Rollback if something goes wrong
kubectl rollout undo deployment/backend -n foodapp

# Delete everything
kubectl delete namespace foodapp

# Get events (for debugging)
kubectl get events -n foodapp --sort-by='.lastTimestamp'

# Execute into a pod
kubectl exec -it -n foodapp deployment/backend -- sh
```

---

## 🔌 API Reference

### Auth Endpoints
| Method | Path                  | Auth | Description       |
|--------|-----------------------|------|-------------------|
| POST   | /api/auth/register    | ❌   | Register new user |
| POST   | /api/auth/login       | ❌   | Login             |
| GET    | /api/auth/me          | ✅   | Get current user  |

### Restaurant Endpoints
| Method | Path                      | Auth | Description          |
|--------|---------------------------|------|----------------------|
| GET    | /api/restaurants          | ❌   | List all restaurants |
| GET    | /api/restaurants/:id      | ❌   | Get one restaurant   |

**Query params:** `?cuisine=Indian` `?search=pizza`

### Food Endpoints
| Method | Path                  | Auth | Description              |
|--------|-----------------------|------|--------------------------|
| GET    | /api/foods            | ❌   | List foods               |
| GET    | /api/foods/:id        | ❌   | Get one food item        |

**Query params:** `?restaurant=<id>` `?category=Starter`

### Cart Endpoints
| Method | Path              | Auth | Description           |
|--------|-------------------|------|-----------------------|
| GET    | /api/cart         | ✅   | Get user's cart       |
| POST   | /api/cart         | ✅   | Add item to cart      |
| PUT    | /api/cart/:foodId | ✅   | Update item quantity  |
| DELETE | /api/cart         | ✅   | Clear cart            |

### Order Endpoints
| Method | Path              | Auth | Description         |
|--------|-------------------|------|---------------------|
| POST   | /api/orders       | ✅   | Place an order      |
| GET    | /api/orders       | ✅   | Get user's orders   |
| GET    | /api/orders/:id   | ✅   | Get a single order  |

### Health Check
| Method | Path    | Description                    |
|--------|---------|--------------------------------|
| GET    | /health | Server + DB status             |

---

## 🗄️ MongoDB Schema

```
users          → name, email, password(hashed), phone, role
restaurants    → name, cuisine, rating, deliveryTime, image, tags
foods          → name, price, category, isVeg, restaurant(ref)
orders         → user(ref), restaurant(ref), items[], status, totalAmount
```

---

## 🔐 Security Notes

1. **JWT_SECRET** — Change the default secret in `k8s/02-secret.yaml` before production
   ```bash
   echo -n 'your-strong-secret-here' | base64
   ```
2. **Passwords** — Hashed with bcryptjs (10 rounds) before storing
3. **CORS** — Configured to allow only the frontend URL
4. **Non-root Docker user** — Backend container runs as non-root for security

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend can't connect to MongoDB | Wait 30s for MongoDB to start, check `MONGO_URI` |
| Frontend shows blank page | Check browser console, verify API URL in `.env` |
| Docker build fails | Run `docker system prune` and retry |
| K8s pods in CrashLoopBackOff | Run `kubectl logs -n foodapp <pod-name>` |
| Images not pulling in K8s | Check image name, run `docker push` first |
| Ingress not working | Enable ingress addon: `minikube addons enable ingress` |

---

## 📚 Learning Resources

- [Docker Documentation](https://docs.docker.com)
- [Kubernetes Documentation](https://kubernetes.io/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Guide](https://expressjs.com/en/guide)
- [React Documentation](https://react.dev)

---

## 📝 Environment Variables Reference

### Backend
| Variable     | Default                            | Description          |
|--------------|------------------------------------|----------------------|
| PORT         | 5000                               | Server port          |
| MONGO_URI    | mongodb://localhost:27017/foodapp  | MongoDB connection   |
| JWT_SECRET   | changeme                           | JWT signing secret   |
| FRONTEND_URL | http://localhost:5173              | CORS allowed origin  |

### Frontend
| Variable      | Default               | Description        |
|---------------|-----------------------|--------------------|
| VITE_API_URL  | http://localhost:5000 | Backend API base URL |
