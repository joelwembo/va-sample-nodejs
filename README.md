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

## License

MIT — see [LICENSE](LICENSE).
