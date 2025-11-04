#### Kubernetes Production Deployment
This project demonstrates how to deploy a full-stack application (frontend + backend) on Kubernetes in production,**using subdomain-based routing, Nginx Ingress Controller**, and**HTTPS via cert-manager.**
 
## Features

- **Separate backend and frontend services**
- **Subdomain-based routing:**
  - `api.yourdomain.com` → Backend
  - `yourdomain.com` and `www.yourdomain.com` → Frontend
- **Automatic HTTPS** using Let's Encrypt and Cert-Manager
- **Secure production setup** using ClusterIP services and Ingress
- **Single external IP** via LoadBalancer for all services


## Prerequisites

Before you begin, make sure you have the following:

- **Kubernetes cluster** (managed or self-hosted)
- **kubectl** configured to access your cluster
- **DNS access** to configure A records

## Deployment Overview

### 1. Install NGINX Ingress Controller

The Ingress Controller handles all incoming HTTP/HTTPS requests and routes them to the correct services.

**View the manifest:**  
[NGINX Ingress Controller v1.15.1](https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.15.1/deploy/static/provider/cloud/deploy.yaml)

**Install using kubectl:**

```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.15.1/deploy/static/provider/cloud/deploy.yaml
```

### 2. Install Cert-Manager

Cert-Manager automates obtaining and renewing TLS certificates from Let's Encrypt.

**View the manifest:**  
[Install Cert-Manager v1.15.1](https://github.com/cert-manager/cert-manager/releases/download/v1.15.1/cert-manager.yaml)

**Install using kubectl:**

```bash
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.15.1/cert-manager.yaml


```
### 3. Configure ClusterIssuer

A **ClusterIssuer** in Cert-Manager defines how Let's Encrypt certificates should be issued across the cluster.

**Create a `cert-issuer.yml` file** 
` kubectl apply -f cert-issuer.yaml`

### 4. Deploy Backend Service

**Folder structure for backend Kubernetes manifests:**

backend/
└── kubernetes/
    ├── deployment.yaml    # Backend Deployment manifest
    └── service.yaml       # Backend ClusterIP Service manifest


**Apply manifests:**

``kubectl apply -f backend/kubernetes/deployment.yaml``
``kubectl apply -f backend/kubernetes/service.yaml``

**Details:**

The backend pods are deployed as a Deployment with replica scaling for high availability.

 Exposed internally using a **ClusterIP Service**.

Use **Secrets or ConfigMap**s to store sensitive data such as database credentials or API keys.

Use **Secrets** or ConfigMaps to store sensitive data like database credentials or API keys.
### 5. Deploy Frontend Service

frontend/
└── kubernetes/
    ├── deployment.yaml
    └── service.yaml

**Apply with:**

``kubectl apply -f frontend/kubernetes/deployment.yaml``
``kubectl apply -f frontend/kubernetes/service.yaml``
### 6. Create Ingress Resource
**Use a Kubernetes Ingress to route traffic based on subdomains and main domains:**

**api.yourdomain.com**→ routes to backend

**yourdomain.com / www.yourdomain.com** → routes to frontend

**Steps:**

**Define an Ingress resource that specifies:**

Hostnames (subdomain and main domain)

Backend services to route requests

TLS annotations for cert-manager to automatically issue a certificate (stored in a TLS secret, e.g., yourdomain-tls)

**Apply the Ingress manifest:**
``kubectl apply -f subdomain-ingress.yml``

### 7. Configure DNS

**After deploying the Ingress Controller, you need to point your domain and subdomains to its external IP.**

**yourdomain.com**→ Ingress Controller external IP

**www.yourdomain.com** → Ingress Controller external IP

**api.yourdomain.com** → Ingress Controller external IP

### 8. Verify Deployment

**After deploying your backend, frontend, and Ingress, verify that everything is working correctly.**
**Steps:**

**Check pods:**

``kubectl get pods``


**Ensure all pods (backend, frontend, Ingress controller) are in Running state.**

**Check services:**

``kubectl get svc``


**Confirm your backend and frontend services are exposed internally as ClusterIP.**

**Confirm the Ingress controller service has an external IP assigned.**

**Check Ingress:**

``kubectl get ingress``


**Confirm hostnames and TLS secrets are correctly listed.**

**Verify HTTPS:**

**Visit your domains in a browser:**

``https://yourdomain.com``

``https://www.yourdomain.com``

``https://api.yourdomain.com``

Ensure the connection is secure and the browser shows a valid TLS certificate.

**Details:**

cert-manager automatically manages TLS certificates; you do not need to manually install them.

Any changes to Ingress or services can be re-applied with kubectl apply -f <manifest>.