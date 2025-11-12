# Contributing to USDT Cash Exchange

Thank you for considering contributing to the USDT Cash Exchange platform! This document provides guidelines and instructions for contributing.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details (OS, Node version, etc.)

### Suggesting Features

Feature suggestions are welcome! Please create an issue with:
- Clear description of the feature
- Use case and benefits
- Possible implementation approach
- Mockups or examples (if applicable)

### Code Contributions

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments where necessary
   - Update documentation

4. **Test your changes**
   - Test backend endpoints
   - Test mobile app on both iOS and Android
   - Ensure no existing functionality is broken

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add: brief description of changes"
   ```

   Use conventional commit messages:
   - `Add:` for new features
   - `Fix:` for bug fixes
   - `Update:` for updates to existing features
   - `Refactor:` for code refactoring
   - `Docs:` for documentation changes

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Provide a clear description
   - Reference any related issues
   - Include screenshots for UI changes

## Development Guidelines

### Code Style

**JavaScript/React Native:**
- Use ES6+ syntax
- Use functional components with hooks
- Use meaningful variable names
- Keep functions small and focused
- Add JSDoc comments for complex functions

**Example:**
```javascript
/**
 * Calculate the total cash amount for a USDT order
 * @param {number} amountUsdt - Amount in USDT
 * @param {number} rate - Exchange rate
 * @returns {number} Total cash amount
 */
const calculateCash = (amountUsdt, rate) => {
  return (amountUsdt * rate).toFixed(2);
};
```

### Backend Guidelines

- Use async/await for asynchronous operations
- Always validate input data
- Handle errors gracefully
- Use parameterized queries for database operations
- Add appropriate HTTP status codes

### Mobile App Guidelines

- Follow React Native best practices
- Use StyleSheet for styling
- Optimize FlatList performance
- Handle loading and error states
- Provide user feedback for actions

### Security

- Never commit sensitive data (API keys, passwords)
- Validate all user inputs
- Use parameterized queries to prevent SQL injection
- Implement proper authentication checks
- Follow OWASP security guidelines

### Testing

Currently, this project doesn't have automated tests, but contributions to add testing are highly welcome!

**Areas needing tests:**
- Backend API endpoints
- Authentication flow
- Order management
- User profile updates
- Mobile app components

## Project Structure

```
USDT_CASH/
├── backend/              # Backend API
│   ├── routes/          # API routes
│   ├── middleware/      # Express middleware
│   ├── database.js      # Database setup
│   └── server.js        # Server entry point
│
├── mobile/              # Mobile app
│   ├── src/
│   │   ├── screens/    # App screens
│   │   ├── context/    # React context
│   │   └── config/     # Configuration
│   └── App.js          # App entry point
│
└── docs/               # Documentation
```

## Areas for Contribution

Here are some areas where contributions would be valuable:

### High Priority
- [ ] Add automated tests (Jest, React Native Testing Library)
- [ ] Implement push notifications
- [ ] Add real-time updates (WebSockets)
- [ ] Improve error handling
- [ ] Add input validation

### Medium Priority
- [ ] Add chat functionality between users
- [ ] Implement rating/review system
- [ ] Add location services integration
- [ ] Create admin dashboard
- [ ] Add transaction history

### Low Priority
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Advanced filters
- [ ] Data export features
- [ ] Analytics dashboard

## Questions?

If you have questions about contributing, feel free to:
- Open an issue
- Reach out to maintainers
- Check existing documentation

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to USDT Cash Exchange! 🚀

