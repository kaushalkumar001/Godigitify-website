# Azure DevOps Secure Files Configuration

The Azure DevOps CI/CD pipeline (`azure-pipelines.yml`) expects two secure files:
1. `backend.env`
2. `frontend.env`

## Step-by-Step Upload Guide in Azure DevOps

1. Go to your Azure DevOps Project: **https://dev.azure.com/GODIGITIFY/GoDigitify**
2. In the left navigation menu, navigate to **Pipelines** &rarr; **Library**.
3. Select the **Secure files** tab at the top.
4. Click **+ Secure file** (Upload):
   - Upload `backend.env` (from `docs/secure-files/backend.env`).
   - Click on the uploaded file and check **Authorize for use in all pipelines** (or click the 3 dots &rarr; **Security** &rarr; toggle **Pipeline permissions**).
5. Click **+ Secure file** again:
   - Upload `frontend.env` (from `docs/secure-files/frontend.env`).
   - Check **Authorize for use in all pipelines**.

---

## File Contents Summary

### `backend.env`
```env
PORT=4000
NODE_ENV=production
API_PREFIX=api/v1
CORS_ORIGIN=https://app-godigitify-web-prod-cin.azurewebsites.net,https://godigitify.com,https://www.godigitify.com
DATABASE_URL="mongodb://<username>:<password>@<cluster>.mongodb.net/godigitify?retryWrites=true&w=majority"
JWT_SECRET=godigitify_super_secret_jwt_access_token_key_2026_prod
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=godigitify_super_secret_refresh_token_key_2026_prod
JWT_REFRESH_EXPIRES_IN=30d
THROTTLE_TTL=60000
THROTTLE_LIMIT=120
NOTIFICATION_ADMIN_EMAIL=admin@godigitify.com
CRM_WEBHOOK_URL=https://api.godigitify.com/webhooks/crm-lead
```

### `frontend.env`
```env
NEXT_PUBLIC_API_URL=https://app-godigitify-prod-cin.azurewebsites.net/api/v1
NEXT_PUBLIC_SITE_URL=https://godigitify.com
```

