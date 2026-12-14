# TraDep

A full-stack bilingual (Arabic/English) platform for students of the Translation Department at Yarmouk University, bringing books, study materials, study plans, articles and faculty information together in one place.

🌐 **Live website:** [https://tra-dep.netlify.app](https://tra-dep.netlify.app/)

## Background

TraDep is a ground-up rebuild of my [original Flask app](https://tradep.pythonanywhere.com), moving to React, NestJS and MongoDB.

## Features

- Email/password and Google sign-in (Firebase Authentication)
- Role-based access (admin and user)
- Books and study materials by category
- Study groups by category
- Articles: signed-in users can publish; authors and admins can delete
- Study plan viewer and faculty directory
- Admin dashboard for managing books, groups and articles
- Image upload and storage with Cloudinary (book covers)
- Arabic and English with full RTL/LTR switching
- Redis response caching and observability with NestJS Observe

## Tech Stack

| Layer               | Technologies                                                    |
| ------------------- | --------------------------------------------------------------- |
| Frontend            | React 19, TypeScript, Vite, React Router, TanStack Query, Axios |
| UI                  | Bootstrap 5, React-Bootstrap, SCSS, Sonner                      |
| Forms               | React Hook Form, Zod                                            |
| Backend             | NestJS, TypeScript, class-validator                             |
| Database            | MongoDB with Mongoose                                           |
| Services            | Firebase Auth, Cloudinary, Redis (Upstash)                      |
| Testing and linting | Vitest, oxlint, ESLint, Prettier                                |

## Localization

- Built with i18next and react-i18next
- Translations split into 8 namespaces per language: `common`, `dashboard`, `home`, `courses`, `study_plan`, `articles`, `faculty`, `metadata`
- Language detected from the saved preference, then the browser, with Arabic as the fallback
- Document direction and font (Cairo for Arabic, Poppins for English) change with the language
- Type-safe translation keys through TypeScript module augmentation

## Project Structure

```
backend/    NestJS API (auth, users, books, articles, courses, groups)
frontend/   React + Vite single-page app
```
