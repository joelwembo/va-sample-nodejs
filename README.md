# va-sample-nodejs

Minimal Node.js HTTP application used as a sample deployment target by the
Valtunox provisioner. Uses [Express](https://expressjs.com/).

## Endpoints

| Method | Path      | Returns                          |
|--------|-----------|----------------------------------|
| GET    | `/`       | HTML landing page (`index.html`) |
| GET    | `/health` | JSON health payload              |

## Configuration

| Env var    | Default | Purpose                                       |
|------------|---------|-----------------------------------------------|
| `app_port` | `3000`  | Port the server binds to (falls back to PORT) |

## Build and run

### Docker

```
docker build -t va-sample-nodejs .
docker run --rm -p 3000:3000 va-sample-nodejs
```

Then open http://localhost:3000.

### Local

```
npm install
npm start
```

## GitHub Actions deployment to Amazon EKS

This repository now includes `.github/workflows/deploy-eks.yml` for automated
build and deployment to **Amazon EKS**.

### Required GitHub repository secrets

- `AWS_REGION` — AWS region of the EKS cluster and ECR repository
- `AWS_ROLE_TO_ASSUME` — IAM role assumed by GitHub Actions via OIDC
- `EKS_CLUSTER_NAME` — target EKS cluster name
- `ECR_REPOSITORY` — target Amazon ECR repository name
- `K8S_NAMESPACE` — optional Kubernetes namespace (defaults to `va-sample-nodejs`)

### What the workflow does

1. Installs Node.js dependencies
2. Assumes the AWS IAM role using GitHub OIDC
3. Logs in to Amazon ECR
4. Builds and pushes the Docker image
5. Updates kubeconfig for the target EKS cluster
6. Applies Kubernetes manifests from `k8s/`
7. Waits for the deployment rollout to complete

### Kubernetes manifests included

- `k8s/namespace.yaml`
- `k8s/deployment.yaml`
- `k8s/service.yaml`

### Notes

- The deployment uses `LoadBalancer` service type for easy public exposure.
- Image tags default to the short Git commit SHA.
- You can trigger the workflow manually with `workflow_dispatch` and provide a custom `image_tag`.

## License

MIT — see [LICENSE](LICENSE).
