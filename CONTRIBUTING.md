# Contributing to Aurora Platform

Thank you for your interest in contributing to the Aurora Platform! This document provides guidelines and instructions for contributing to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Convention](#commit-convention)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Documentation](#documentation)

## 🤝 Code of Conduct

We are committed to providing a welcoming and inclusive environment for everyone. Please:

- Be respectful and considerate
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have:

- Node.js v18 or higher
- pnpm v8 or higher
- Docker and Docker Compose
- Git

### Setting Up Your Development Environment

1. **Fork the Repository**
   
   Click the "Fork" button at the top right of the repository page.

2. **Clone Your Fork**
   
   ```bash
   git clone https://github.com/YOUR_USERNAME/aurora-platform.git
   cd aurora-platform
   ```

3. **Add Upstream Remote**
   
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/aurora-platform.git
   ```

4. **Install Dependencies**
   
   ```bash
   pnpm install
   ```

5. **Set Up Environment Variables**
   
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env.local
   ```

6. **Start Infrastructure Services**
   
   ```bash
   pnpm docker:up
   ```

7. **Run Database Migrations**
   
   ```bash
   pnpm db:migrate
   pnpm db:seed
   ```

8. **Start Development Servers**
   
   ```bash
   pnpm dev
   ```

## 🔄 Development Workflow

### Creating a Feature Branch

Always create a new branch for your work:

```bash
# Update your local main branch
git checkout main
git pull upstream main

# Create a feature branch
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b fix/bug-description
```

### Making Changes

1. **Write Code**
   - Follow the coding standards (see below)
   - Write tests for new features
   - Update documentation as needed

2. **Test Your Changes**
   
   ```bash
   # Run tests
   pnpm test
   
   # Run linting
   pnpm lint
   
   # Run type checking
   pnpm typecheck
   ```

3. **Commit Your Changes**
   
   Follow the commit convention (see below):
   
   ```bash
   git add .
   git commit -m "feat: add user profile page"
   ```

4. **Keep Your Branch Updated**
   
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

5. **Push to Your Fork**
   
   ```bash
   git push origin feature/your-feature-name
   ```

## 📝 Coding Standards

### General Guidelines

- Write clean, readable, and maintainable code
- Follow the Single Responsibility Principle
- Keep functions small and focused
- Use meaningful variable and function names
- Avoid premature optimization
- Write self-documenting code

### TypeScript

- Use TypeScript strict mode
- Avoid `any` type; use `unknown` if type is truly unknown
- Define interfaces for complex objects
- Use type inference where appropriate

```typescript
// Good
interface User {
  id: string;
  name: string;
  email: string;
}

function getUser(id: string): Promise<User> {
  // implementation
}

// Avoid
function getUser(id: any): any {
  // implementation
}
```

### Naming Conventions

- **Variables and Functions**: camelCase
  ```typescript
  const userName = 'John';
  function getUserById(id: string) { }
  ```

- **Classes and Interfaces**: PascalCase
  ```typescript
  class UserService { }
  interface UserProfile { }
  ```

- **Constants**: UPPER_SNAKE_CASE
  ```typescript
  const MAX_RETRY_COUNT = 3;
  const API_BASE_URL = 'https://api.example.com';
  ```

- **Private Properties**: prefix with underscore
  ```typescript
  class Example {
    private _internalState: string;
  }
  ```

### File Organization

- One component/class per file
- Name files after their default export
- Use index files for barrel exports

```
components/
├── Button/
│   ├── Button.tsx
│   ├── Button.test.tsx
│   ├── Button.styles.ts
│   └── index.ts
```

### Import Order

Group imports with blank lines between groups:

```typescript
// 1. External packages
import React from 'react';
import { useQuery } from '@tanstack/react-query';

// 2. Internal modules
import { apiClient } from '@/lib/api-client';
import { Button } from '@/components/ui/Button';

// 3. Relative imports
import { UserProfile } from './UserProfile';
import styles from './styles.module.css';
```

### React Components

- Use functional components with hooks
- Use TypeScript for prop types
- Extract complex logic into custom hooks
- Keep components focused and composable

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  children: React.ReactNode;
}

export function Button({ variant = 'primary', onClick, children }: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

### Backend Structure

- Separate concerns: routes, controllers, services, models
- Use dependency injection where appropriate
- Handle errors consistently
- Validate input at the API boundary

```typescript
// routes/users.routes.ts
router.get('/users/:id', authenticate, getUserController);

// controllers/users.controller.ts
export async function getUserController(req: Request, res: Response) {
  try {
    const user = await userService.getById(req.params.id);
    res.json({ data: user });
  } catch (error) {
    handleError(error, res);
  }
}

// services/user.service.ts
export async function getById(id: string): Promise<User> {
  return await db.user.findUnique({ where: { id } });
}
```

### Error Handling

- Use try-catch blocks
- Provide meaningful error messages
- Log errors appropriately
- Don't expose sensitive information in error responses

```typescript
try {
  const result = await riskyOperation();
  return result;
} catch (error) {
  logger.error('Operation failed', { error, context: { userId } });
  throw new AppError('Operation failed', 500);
}
```

### Testing

- Write tests for all new features
- Aim for high test coverage (>80%)
- Test edge cases and error conditions
- Use descriptive test names

```typescript
describe('UserService', () => {
  describe('getById', () => {
    it('returns user when id exists', async () => {
      const user = await userService.getById('123');
      expect(user).toBeDefined();
      expect(user.id).toBe('123');
    });

    it('throws error when user not found', async () => {
      await expect(userService.getById('invalid'))
        .rejects
        .toThrow('User not found');
    });
  });
});
```

## 📝 Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages:

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring (no functionality change)
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks (dependencies, build config, etc.)
- `ci`: CI/CD changes

### Examples

```bash
feat(auth): add password reset functionality

Implement password reset via email with secure token generation.
Tokens expire after 1 hour for security.

Closes #123

---

fix(api): handle null values in user profile

Previously null values caused 500 errors. Now returns proper
default values.

---

docs: update deployment guide

Add instructions for Railway deployment.

---

refactor(users): simplify user validation logic

Extract validation to separate service for better reusability.
```

### Rules

- Use present tense ("add feature" not "added feature")
- Use imperative mood ("move cursor to..." not "moves cursor to...")
- Don't capitalize first letter
- No period at the end of the subject line
- Subject line max 72 characters
- Reference issues/PRs in footer

## 🔀 Pull Request Process

### Before Submitting

1. **Update Your Branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run All Checks**
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm test
   ```

3. **Update Documentation**
   - Update README if adding features
   - Add JSDoc comments for public APIs
   - Update CHANGELOG if needed

### Creating a Pull Request

1. **Push Your Branch**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Open PR on GitHub**
   - Use a clear, descriptive title
   - Follow the PR template
   - Reference related issues

3. **PR Title Format**
   ```
   feat(scope): brief description
   ```

4. **PR Description Should Include**
   - What changes were made
   - Why the changes were made
   - How to test the changes
   - Screenshots (if UI changes)
   - Related issues

### Example PR Description

```markdown
## Description
Adds user profile editing functionality with validation.

## Changes
- Add profile edit form component
- Implement profile update API endpoint
- Add input validation with Zod
- Add unit tests for validation logic

## Testing
1. Navigate to /profile
2. Click "Edit Profile"
3. Update name and bio
4. Click "Save"
5. Verify changes persist

## Screenshots
[Screenshot of profile page]

Closes #456
```

### Review Process

- At least one approval required
- All CI checks must pass
- Address reviewer feedback
- Keep the PR focused and reasonably sized
- Be responsive to comments

### After Approval

- Squash commits if needed
- Rebase on main if conflicts
- Maintainer will merge

## 🐛 Reporting Bugs

### Before Reporting

1. Check existing issues to avoid duplicates
2. Verify the bug exists in the latest version
3. Gather relevant information

### Bug Report Template

```markdown
## Description
Clear description of the bug.

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen.

## Actual Behavior
What actually happened.

## Environment
- OS: [e.g., macOS 13.0]
- Node version: [e.g., 18.17.0]
- Browser: [e.g., Chrome 115]
- Version: [e.g., 1.0.0]

## Screenshots
If applicable.

## Additional Context
Any other relevant information.

## Logs
```
[Relevant log output]
```
```

## 💡 Suggesting Features

### Feature Request Template

```markdown
## Problem
What problem does this feature solve?

## Proposed Solution
How should this feature work?

## Alternatives Considered
What other approaches did you consider?

## Additional Context
Any mockups, examples, or references.

## Implementation Ideas
(Optional) How might this be implemented?
```

## 📚 Documentation

### When to Update Documentation

- Adding new features
- Changing existing behavior
- Adding configuration options
- Changing API endpoints

### Documentation Guidelines

- Write clearly and concisely
- Use examples where appropriate
- Keep documentation up-to-date with code
- Test commands and code examples

### Documentation Locations

- **README.md**: Project overview, quick start
- **backend/README.md**: Backend-specific documentation
- **frontend/README.md**: Frontend-specific documentation
- **docs/DEPLOYMENT.md**: Deployment instructions
- **docs/TESTING.md**: Testing guide
- **backend/docs/api/**: API documentation

## 🎯 Best Practices

### Code Review

- Review others' PRs
- Provide constructive feedback
- Be respectful and kind
- Focus on code, not the person
- Explain your reasoning

### Communication

- Be clear and concise
- Use proper grammar and spelling
- Be patient and helpful
- Ask questions when unsure
- Update issues/PRs with progress

### Git Hygiene

- Keep commits atomic and focused
- Write meaningful commit messages
- Don't commit generated files
- Don't commit secrets or credentials
- Rebase instead of merge when possible

## 🏆 Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project README

Thank you for contributing to Aurora Platform! 🎉

---

## Questions?

If you have questions:
- Open a discussion on GitHub
- Ask in pull request comments
- Check existing documentation

We're here to help! 🚀
