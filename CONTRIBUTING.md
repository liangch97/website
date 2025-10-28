# Contributing to the Project

Thank you for your interest in contributing to this project! We welcome contributions from the community and are grateful for your support.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing Guidelines](#testing-guidelines)
- [Documentation](#documentation)
- [Issue Reporting](#issue-reporting)
- [Community](#community)

## Code of Conduct

This project adheres to a Code of Conduct that all contributors are expected to follow. Please read the full text to understand what actions will and will not be tolerated.

### Our Pledge

We pledge to make participation in our project and community a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

## Getting Started

### Prerequisites

Before contributing, ensure you have:

1. Set up your development environment (see [README.md](./README.md))
2. Installed all required dependencies
3. Created a GitHub account
4. Forked the repository

### Setting Up Your Development Environment

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/PROJECT_NAME.git
cd PROJECT_NAME

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/PROJECT_NAME.git

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Set up environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Run database migrations
cd backend && npm run migrate

# Start development servers
npm run dev
```

## Development Workflow

### 1. Create a Branch

Always create a new branch for your work:

```bash
# Update your local main branch
git checkout main
git pull upstream main

# Create a new branch
git checkout -b feature/your-feature-name
# or
git checkout -b bugfix/issue-description
# or
git checkout -b docs/documentation-update
```

### Branch Naming Conventions

- `feature/` - New features (e.g., `feature/add-user-profile`)
- `bugfix/` - Bug fixes (e.g., `bugfix/fix-login-error`)
- `hotfix/` - Urgent production fixes (e.g., `hotfix/security-patch`)
- `docs/` - Documentation changes (e.g., `docs/update-api-guide`)
- `refactor/` - Code refactoring (e.g., `refactor/optimize-queries`)
- `test/` - Test additions or changes (e.g., `test/add-auth-tests`)
- `chore/` - Maintenance tasks (e.g., `chore/update-dependencies`)

### 2. Make Your Changes

- Write clear, concise, and maintainable code
- Follow the project's coding standards
- Add tests for new features or bug fixes
- Update documentation as needed
- Run tests locally before pushing

### 3. Test Your Changes

```bash
# Backend
cd backend
npm run lint
npm run typecheck
npm test
npm run build

# Frontend
cd frontend
npm run lint
npm run typecheck
npm test
npm run build
```

### 4. Commit Your Changes

Follow the commit message guidelines below:

```bash
git add .
git commit -m "feat: add user profile page"
```

### 5. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 6. Create a Pull Request

1. Go to the original repository on GitHub
2. Click "New Pull Request"
3. Select your fork and branch
4. Fill out the PR template with all required information
5. Submit the pull request

## Coding Standards

### General Principles

- **DRY (Don't Repeat Yourself)**: Avoid code duplication
- **KISS (Keep It Simple, Stupid)**: Write simple, understandable code
- **YAGNI (You Aren't Gonna Need It)**: Don't add functionality until needed
- **SOLID Principles**: Follow object-oriented design principles
- **Separation of Concerns**: Keep different functionalities separate

### TypeScript / JavaScript

#### Code Style

```typescript
// ✅ Good
interface User {
  id: string;
  email: string;
  name: string;
}

const getUserById = async (id: string): Promise<User> => {
  const user = await userRepository.findById(id);
  if (!user) {
    throw new NotFoundError('User not found');
  }
  return user;
};

// ❌ Bad
function getUser(id) {
  return userRepository.findById(id);
}
```

#### Naming Conventions

- **Variables & Functions**: camelCase (`getUserProfile`, `isAuthenticated`)
- **Classes & Interfaces**: PascalCase (`UserController`, `AuthService`)
- **Constants**: SCREAMING_SNAKE_CASE (`MAX_LOGIN_ATTEMPTS`)
- **Private properties**: underscore prefix (`_privateMethod`)
- **Boolean variables**: use `is`, `has`, `should` prefix (`isActive`, `hasPermission`)

#### File Organization

- One component/class per file
- Related files grouped in directories
- Index files for clean imports
- Keep files under 300 lines when possible

### React / Frontend

#### Component Structure

```typescript
// Good component structure
import { FC, useState } from 'react';
import { Button } from '@/components/Button';
import styles from './UserProfile.module.css';

interface UserProfileProps {
  userId: string;
  onUpdate?: (user: User) => void;
}

export const UserProfile: FC<UserProfileProps> = ({ userId, onUpdate }) => {
  const [user, setUser] = useState<User | null>(null);

  // Event handlers
  const handleUpdate = () => {
    // Implementation
  };

  // Effects
  useEffect(() => {
    loadUser();
  }, [userId]);

  // Render
  return (
    <div className={styles.container}>
      {/* Component JSX */}
    </div>
  );
};
```

#### Hooks Guidelines

- Use built-in hooks when possible
- Extract complex logic into custom hooks
- Follow hooks rules (don't call inside loops/conditions)
- Name custom hooks with `use` prefix

### Backend / API

#### Controller Pattern

```typescript
// Good controller
export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validatedData = userSchema.parse(req.body);
    const user = await userService.createUser(validatedData);
    
    return res.status(201).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};
```

#### Service Layer

- Business logic belongs in services, not controllers
- Services should be reusable and testable
- Keep services focused on single responsibility

#### Error Handling

```typescript
// Custom error classes
class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number,
    public code: string
  ) {
    super(message);
  }
}

// Usage
throw new AppError('User not found', 404, 'USER_NOT_FOUND');
```

### Database

- Use migrations for all schema changes
- Never commit direct database changes
- Always include rollback migrations
- Test migrations before committing

### Testing

- Write tests for all new features
- Aim for >80% code coverage
- Test edge cases and error conditions
- Use descriptive test names

```typescript
// Good test structure
describe('UserService', () => {
  describe('createUser', () => {
    it('should create a user with valid data', async () => {
      // Arrange
      const userData = { email: 'test@example.com', name: 'Test' };
      
      // Act
      const user = await userService.createUser(userData);
      
      // Assert
      expect(user).toBeDefined();
      expect(user.email).toBe(userData.email);
    });

    it('should throw error for duplicate email', async () => {
      // Test implementation
    });
  });
});
```

## Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semicolons, etc.)
- **refactor**: Code refactoring without feature changes
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **build**: Build system or external dependency changes
- **ci**: CI/CD configuration changes
- **chore**: Other changes that don't modify src or test files
- **revert**: Reverts a previous commit

### Scope

Optional, specifies the area of change:
- `auth` - Authentication related
- `api` - API changes
- `ui` - User interface
- `db` - Database
- `deps` - Dependencies

### Examples

```bash
# Feature
feat(auth): add password reset functionality

# Bug fix
fix(api): resolve user creation validation error

# Documentation
docs(readme): update installation instructions

# Breaking change
feat(api)!: change user endpoint response format

BREAKING CHANGE: User endpoint now returns nested profile object
```

### Rules

1. Use imperative mood ("add" not "added" or "adds")
2. Don't capitalize first letter
3. No period at the end
4. Keep subject line under 72 characters
5. Reference issues in the footer (`Fixes #123`, `Closes #456`)

## Pull Request Process

### Before Submitting

- [ ] All tests pass locally
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No unnecessary console.logs or debug code
- [ ] Commit messages follow guidelines

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] New feature (non-breaking change adding functionality)
- [ ] Breaking change (fix or feature causing existing functionality to break)
- [ ] Documentation update

## Related Issues
Closes #123

## How Has This Been Tested?
Description of testing

## Screenshots (if applicable)
Before/after screenshots

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code where necessary
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing tests pass locally
```

### Review Process

1. **Automated Checks**: CI must pass
2. **Code Review**: At least one approval required
3. **Testing**: Reviewer tests changes if needed
4. **Documentation**: Verify docs are updated
5. **Merge**: Squash and merge preferred

### After PR Approval

- Squash commits if needed
- Delete branch after merge
- Close related issues

## Testing Guidelines

### Test Coverage Requirements

- **Minimum**: 80% overall coverage
- **Critical paths**: 100% coverage
- **New features**: Must include tests

### What to Test

#### Unit Tests
- Individual functions and methods
- Component rendering and behavior
- Utility functions
- Validation logic

#### Integration Tests
- API endpoints
- Database operations
- Service interactions
- Authentication flows

#### E2E Tests
- Critical user journeys
- Multi-step workflows
- Cross-browser compatibility

### Testing Best Practices

```typescript
// ✅ Good test
describe('Authentication', () => {
  it('should return token for valid credentials', async () => {
    const credentials = { email: 'test@example.com', password: 'password123' };
    const response = await login(credentials);
    
    expect(response.token).toBeDefined();
    expect(response.user.email).toBe(credentials.email);
  });
});

// ❌ Bad test
it('works', () => {
  expect(true).toBe(true);
});
```

## Documentation

### What to Document

- **Code**: Complex logic, public APIs, non-obvious decisions
- **README**: Setup, usage, deployment
- **API**: All endpoints, request/response formats
- **Architecture**: System design, data flow
- **Decisions**: ADRs (Architecture Decision Records) for major choices

### Documentation Standards

- Use clear, concise language
- Provide examples where helpful
- Keep documentation up-to-date with code changes
- Use proper Markdown formatting
- Include diagrams for complex flows

### JSDoc Comments

```typescript
/**
 * Creates a new user in the system
 * 
 * @param userData - The user data to create
 * @param options - Optional creation settings
 * @returns The created user object
 * @throws {ValidationError} If user data is invalid
 * @throws {ConflictError} If email already exists
 * 
 * @example
 * const user = await createUser({
 *   email: 'test@example.com',
 *   name: 'Test User'
 * });
 */
export const createUser = async (
  userData: CreateUserDto,
  options?: CreateUserOptions
): Promise<User> => {
  // Implementation
};
```

## Issue Reporting

### Before Creating an Issue

1. Search existing issues to avoid duplicates
2. Check if it's already fixed in the latest version
3. Gather relevant information (error messages, logs, screenshots)

### Bug Report Template

```markdown
## Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g., macOS 12.0]
- Browser: [e.g., Chrome 96]
- Node: [e.g., 18.0.0]
- Version: [e.g., 1.0.0]

## Additional Context
Any other relevant information

## Screenshots
If applicable
```

### Feature Request Template

```markdown
## Problem
Describe the problem this feature would solve

## Proposed Solution
How you envision this feature working

## Alternatives Considered
Other solutions you've considered

## Additional Context
Any other information
```

## Community

### Getting Help

- **Documentation**: Check the README and other docs first
- **Issues**: Search existing issues or create a new one
- **Discussions**: Use GitHub Discussions for questions
- **Chat**: Join our Slack/Discord channel
- **Email**: Contact maintainers at [email]

### Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project documentation

### License

By contributing, you agree that your contributions will be licensed under the project's license.

---

Thank you for contributing! 🎉
