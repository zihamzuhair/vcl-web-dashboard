# Setup Guide

This guide will walk you through setting up the Angular 20 Zoneless Dashboard application from scratch.

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v18.19.0 or higher)
   - Download from: https://nodejs.org/
   - Verify installation:
     ```bash
     node --version
     ```

2. **npm** (v10.0.0 or higher)
   - Comes with Node.js
   - Verify installation:
     ```bash
     npm --version
     ```

3. **Angular CLI** (v19.0.0 or higher)
   - Install globally:
     ```bash
     npm install -g @angular/cli@latest
     ```
   - Verify installation:
     ```bash
     ng version
     ```

### Recommended Software

1. **VS Code** (or your preferred IDE)
   - Download from: https://code.visualstudio.com/

2. **VS Code Extensions:**
   - Angular Language Service
   - Tailwind CSS IntelliSense
   - ESLint
   - Prettier
   - Auto Rename Tag
   - Path Intellisense

## Installation Steps

### 1. Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd angular-dashboard

# If downloaded as ZIP
# Extract and navigate to the project directory
```

### 2. Install Dependencies

Install all project dependencies:

```bash
npm install
```

This will install:
- Angular 19 and its dependencies
- Tailwind CSS
- PrimeNG and PrimeIcons
- Chart.js and ng2-charts
- SweetAlert2
- @ngrx/signals
- RxJS
- All dev dependencies

### 3. Verify Installation

Check if all dependencies are installed correctly:

```bash
npm list --depth=0
```

## Running the Application

### Development Server

Start the development server:

```bash
npm start
```

Or:

```bash
ng serve
```

The application will be available at:
```
http://localhost:4200
```

### Development Server Options

**Custom Port:**
```bash
ng serve --port 4300
```

**Open Browser Automatically:**
```bash
ng serve --open
```

**Disable Host Check (for remote access):**
```bash
ng serve --host 0.0.0.0 --disable-host-check
```

### Watch Mode

The dev server runs with watch mode enabled by default. Any changes you make to the source files will automatically trigger a rebuild and browser refresh.

## Building for Production

### Production Build

Create an optimized production build:

```bash
npm run build
```

Or:

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/angular-dashboard/` directory.

### Build Output

After building, you'll see:
- Optimized JavaScript bundles
- Minified CSS
- Compressed assets
- Source maps (if enabled)

### Serving Production Build

To test the production build locally:

1. Install a static server:
   ```bash
   npm install -g serve
   ```

2. Serve the build:
   ```bash
   serve -s dist/angular-dashboard
   ```

## Configuration

### Environment Files

The project uses environment files for configuration:

**Development (default):**
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: '/data'
};
```

**Production:**
```typescript
// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.yourdomain.com'
};
```

### Tailwind Configuration

Customize Tailwind in `tailwind.config.js`:

```javascript
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // Add custom colors
      }
    }
  }
};
```

### Angular Configuration

Main configuration is in `angular.json`:
- Build options
- Development server settings
- Asset paths
- Style and script includes

### TypeScript Configuration

TypeScript settings in `tsconfig.json`:
- Compiler options
- Path aliases
- Strict mode settings

## IDE Setup

### VS Code

1. **Install recommended extensions**

2. **Configure settings** (`.vscode/settings.json`):
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "tailwindCSS.experimental.classRegex": [
    ["class:\\s*?[\"'`]([^\"'`]*).*?,", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

3. **Add to workspace recommendations** (`.vscode/extensions.json`):
```json
{
  "recommendations": [
    "angular.ng-template",
    "bradlc.vscode-tailwindcss",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode"
  ]
}
```

## Troubleshooting

### Common Issues

#### 1. Port Already in Use

**Error:** `Port 4200 is already in use`

**Solution:**
```bash
# Use a different port
ng serve --port 4300

# Or kill the process using port 4200 (Windows)
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# Or kill the process (Mac/Linux)
lsof -ti:4200 | xargs kill
```

#### 2. Module Not Found

**Error:** `Cannot find module '@angular/core'`

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 3. TypeScript Errors

**Error:** Various TypeScript compilation errors

**Solution:**
```bash
# Clear Angular cache
rm -rf .angular

# Clear TypeScript cache
rm -rf node_modules/.cache

# Rebuild
ng serve
```

#### 4. Tailwind CSS Not Working

**Error:** Tailwind classes not applying

**Solution:**
1. Verify `tailwind.config.js` content paths
2. Check `styles.scss` has Tailwind directives:
   ```scss
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
3. Restart dev server

#### 5. PrimeNG Styles Missing

**Error:** PrimeNG components not styled

**Solution:**
Verify styles are included in `angular.json`:
```json
"styles": [
  "src/styles.scss",
  "node_modules/primeicons/primeicons.css",
  "node_modules/primeng/resources/themes/lara-light-blue/theme.css",
  "node_modules/primeng/resources/primeng.min.css"
]
```

### Performance Issues

#### Slow Build Times

**Solutions:**
1. Disable source maps in development:
   ```json
   // angular.json
   "sourceMap": false
   ```

2. Use incremental builds:
   ```bash
   ng build --watch
   ```

3. Increase Node.js memory:
   ```bash
   node --max_old_space_size=8192 node_modules/@angular/cli/bin/ng serve
   ```

#### High Memory Usage

**Solutions:**
1. Close unnecessary applications
2. Increase system swap space
3. Use `--optimization=false` in development

## Testing

### Run Unit Tests

```bash
npm test
```

Or:

```bash
ng test
```

### Run Tests with Coverage

```bash
ng test --code-coverage
```

Coverage reports will be in `coverage/` directory.

### Run Tests in Headless Mode

```bash
ng test --browsers=ChromeHeadless --watch=false
```

## Linting

### Run Linter

```bash
ng lint
```

### Auto-fix Linting Issues

```bash
ng lint --fix
```

## Code Formatting

### Format All Files

```bash
npm run format
```

### Check Formatting

```bash
npm run format:check
```

## Development Workflow

### Recommended Workflow

1. **Start development server:**
   ```bash
   npm start
   ```

2. **Make changes** to source files

3. **Check browser** for automatic reload

4. **Run tests** for affected components:
   ```bash
   ng test
   ```

5. **Run linter** before committing:
   ```bash
   ng lint
   ```

6. **Commit changes** following commit message conventions

### Hot Reload

The development server supports hot module replacement (HMR):
- Changes to TypeScript files trigger full reload
- Changes to templates trigger instant update
- Changes to styles trigger instant update

## Deployment

### Deploy to Production

1. **Build for production:**
   ```bash
   npm run build
   ```

2. **Test the build locally:**
   ```bash
   serve -s dist/angular-dashboard
   ```

3. **Deploy to hosting provider:**
   - Static hosting: Netlify, Vercel, GitHub Pages
   - Cloud platforms: AWS S3, Azure Static Web Apps
   - Traditional hosting: Apache, Nginx

### Deploy to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist/angular-dashboard
   ```

### Deploy to GitHub Pages

1. **Install angular-cli-ghpages:**
   ```bash
   npm install -g angular-cli-ghpages
   ```

2. **Deploy:**
   ```bash
   ng build --base-href /repository-name/
   ngh --dir=dist/angular-dashboard
   ```

## First Run

On the first run of the application:

1. **Navigate to the app** - Open `http://localhost:4200` in your browser
2. **You'll be redirected to signin** - The app starts at the authentication page
3. **Check the console** - Mock user credentials are logged to the browser console
4. **Login with test credentials:**
   - Email: `demo@example.com`
   - Password: `Demo123!`
5. **Explore the dashboard** - After login, you'll have access to all features

**Available Test Users:**
| Email | Password | Role |
|-------|----------|------|
| admin@dashboard.com | Admin123! | Admin |
| demo@example.com | Demo123! | Admin |
| john@example.com | John123! | User |
| jane@example.com | Jane123! | User |

See `CREDENTIALS.md` for detailed information about test accounts.

## Next Steps

After setup is complete:

1. **Login to the application** - Use test credentials above
2. **Explore the codebase** - Review the project structure
3. **Read the documentation** - Check other docs in `/doc` folder
4. **Test the features:**
   - Dashboard overview with stats and charts
   - Analytics page with detailed metrics
   - Reports listing
   - Settings with all six sub-pages
   - Signup and reset password flows
5. **Start developing** - Add your own features
6. **Customize styling** - Modify Tailwind config and themes
7. **Connect to API** - Replace mock data with real API calls

## Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [PrimeNG Documentation](https://primeng.org/)
- [Chart.js Documentation](https://www.chartjs.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)

## Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review Angular CLI documentation
3. Search for similar issues on GitHub
4. Ask in Angular community forums
5. Create an issue in the project repository

## Version Information

This project was created with:
- Angular CLI: 19.0.0
- Angular: 19.0.0
- Node: 18.19.0+
- npm: 10.0.0+
- TypeScript: 5.5.0

Ensure your environment matches or exceeds these versions for compatibility.

