# Framework
Created this project using Playwright.

# Website
https://the-internet.herokuapp.com/login

This publicly available testing website.

## Test Coverage

### Task 1 – Secure Login
- Valid login : Test Case 1
- Invalid login : Test Case 2
- Screenshot capture on failure : Modify either username or password in test case 1 and run the test 
- Bot detection simulation : Test Case 3
- CAPTCHA detection logic : In most testing environments, CAPTCHA is either disabled or replaced with test keys provided by the CAPTCHA provider. Automation frameworks should detect CAPTCHA and allow manual completion rather than trying to break it. Since the selected demo testing website does not include CAPTCHA or MFA functionality, the detection logic could not be executed during runtime.

### Task 2 – XSS & Input Validation
- Script injection tests : Test Case 1
- Special character sanitization : Test Case 2
- Error message validation : Test Case 2

### Task 3 – Session Management
- Login → Logout → Session reuse validation : Test Case 1
- Cookie security checks (Secure flag) : Test Case 2
-  Simulate multiple active sessions and check if redundant tokens are invalidated
properly. : After logout, the automation attempts to access a secure page again to verify that the previous session is invalidated. The demo test website does not expose session tokens or support multiple concurrent session management, so token-level validation could not be fully implemented.

## Design Approach
- Page Object Model used for maintainability
- Reusable login methods
- Playwright assertions for reliability

## Run Tests

Install dependencies:

npm install

Run tests:

npx playwright test