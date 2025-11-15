# Test Credentials

Use these credentials to login to the dashboard application:

## Mock Users

### Admin Account
- **Email:** `admin@dashboard.com`
- **Password:** `Admin123!`
- **Role:** Admin
- **Description:** Full access administrator account

### Demo Account
- **Email:** `demo@example.com`
- **Password:** `Demo123!`
- **Role:** Admin
- **Description:** Demo administrator account for testing

### User Accounts

#### John Doe
- **Email:** `john@example.com`
- **Password:** `John123!`
- **Role:** User

#### Jane Smith
- **Email:** `jane@example.com`
- **Password:** `Jane123!`
- **Role:** User

---

## Creating New Accounts

You can also create a new account by:
1. Going to the **Sign Up** page
2. Filling in your details
3. Using a password that meets these requirements:
   - Minimum 8 characters
   - At least one uppercase letter
   - At least one lowercase letter
   - At least one number
   - Example: `NewUser123!`

---

## Password Reset

The password reset functionality is available but only simulates sending an email. You can test the UI flow by:
1. Clicking "Forgot password?" on the signin page
2. Entering any of the registered emails above

---

## Session Management

- **Remember Me (checked):** Session persists in localStorage (24 hours)
- **Remember Me (unchecked):** Session persists in sessionStorage (until browser closes)
- Sessions automatically expire after 24 hours

---

## Testing Tips

1. **Quick Login:** Use `demo@example.com` / `Demo123!` for fastest access
2. **Check Console:** Mock user credentials are logged to the browser console on first load
3. **Multiple Accounts:** Try logging in with different users to see role-based features
4. **Logout:** Use the logout option in the navbar to test re-authentication
5. **Protected Routes:** Try accessing `/dashboard` directly when not logged in to test the auth guard

---

## Development Notes

- Mock users are automatically initialized in localStorage on first run
- Password validation is enforced on signup but uses actual password matching for mock users
- For users created via signup, any non-empty password will work for subsequent logins (simplified mock)

