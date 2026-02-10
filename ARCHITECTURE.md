# Architecture Documentation

## System Overview

This document provides an in-depth look at the architectural decisions, design patterns, and technical implementation of the Giakaa CMS project.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Public     │  │    Admin     │  │   Common     │     │
│  │   Pages      │  │    CMS       │  │   Components │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         │                 │                   │             │
│         └─────────────────┴───────────────────┘             │
│                           │                                 │
│                    ┌──────▼──────┐                          │
│                    │ API Services │                         │
│                    │ (React Query)│                         │
│                    └──────┬──────┘                          │
└───────────────────────────┼──────────────────────────────────┘
                            │ HTTP/REST
                  ┌─────────▼─────────┐
                  │   Express.js API  │
                  ├───────────────────┤
                  │  Routes & Controllers
                  │  Validation Layer
                  │  Error Handling
                  └─────────┬─────────┘
                            │
              ┌─────────────┴─────────────┐
              │                           │
        ┌─────▼─────┐             ┌───────▼────────┐
        │  MongoDB  │             │  PostgreSQL    │
        │  (Content)│             │  (Future)      │
        └───────────┘             └────────────────┘
```

## Frontend Architecture

### Technology Stack
- **React 18**: Latest features including concurrent rendering
- **TypeScript**: Type safety and better developer experience
- **Tailwind CSS**: Utility-first CSS framework
- **React Router v6**: Client-side routing with code splitting
- **React Query**: Server state management and caching
- **React Helmet Async**: SEO meta tag management

### Component Structure

```
src/
├── components/
│   ├── common/           # Reusable UI components
│   │   └── LoadingSpinner.tsx
│   ├── home/             # Homepage components
│   │   └── HeroSlider.tsx
│   └── layout/           # Layout components
│       ├── Navbar.tsx
│       └── Footer.tsx
├── pages/                # Route-level components
│   ├── admin/            # Admin CMS pages
│   │   ├── AdminDashboard.tsx
│   │   ├── AdminHero.tsx
│   │   ├── AdminBlogList.tsx
│   │   └── AdminBlogEditor.tsx
│   ├── HomePage.tsx
│   ├── BlogListPage.tsx
│   ├── BlogDetailPage.tsx
│   └── NotFoundPage.tsx
├── services/             # API integration layer
│   ├── api.ts            # Axios instance with interceptors
│   ├── heroService.ts
│   └── blogService.ts
├── App.tsx               # Main app with routing
└── index.tsx             # Entry point
```

### Design Patterns

#### 1. **Separation of Concerns**
- **Presentation Layer**: React components focus on UI
- **Business Logic**: Services handle API communication
- **State Management**: React Query manages server state

#### 2. **Composition Pattern**
```tsx
// Layout composition
<Router>
  <Navbar />
  <main>
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  </main>
  <Footer />
</Router>
```

#### 3. **Lazy Loading & Code Splitting**
```tsx
const HomePage = lazy(() => import('./pages/HomePage'));
```
Benefits:
- Reduced initial bundle size
- Faster initial page load
- On-demand loading of route components

#### 4. **Custom Hooks Pattern**
Using React Query for data fetching:
```tsx
const { data, isLoading, error } = useQuery(
  'heroSlides',
  heroService.getAll
);
```

### State Management Strategy

**Server State (React Query)**
- API responses
- Cache management
- Background refetching
- Optimistic updates

**Client State (useState/useReducer)**
- Form inputs
- UI state (modals, dropdowns)
- Local selections

**Why React Query?**
- Automatic caching and background updates
- Built-in loading and error states
- Query invalidation on mutations
- Reduced boilerplate compared to Redux

### Routing Strategy

#### SEO-Friendly URLs
- `/` - Homepage
- `/blog` - Blog list
- `/blog/:slug` - Individual blog post
- `/admin` - Admin dashboard
- `/admin/hero` - Hero slider management
- `/admin/blogs` - Blog management

#### Code Splitting Points
- Each route is lazy-loaded
- Shared components bundled together
- Vendor code split automatically by Webpack

### Performance Optimizations

#### 1. **Image Optimization**
- Lazy loading with browser native `loading="lazy"`
- Responsive images with Swiper
- Planned: WebP format with fallbacks

#### 2. **Bundle Optimization**
- Code splitting by route
- Tree shaking of unused code
- Minification in production

#### 3. **Rendering Optimization**
- Avoid unnecessary re-renders
- React.memo for expensive components
- Proper dependency arrays in useEffect

## Backend Architecture

### Technology Stack
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **TypeScript**: Type safety
- **MongoDB + Mongoose**: NoSQL database
- **PostgreSQL (planned)**: Relational database
- **Joi**: Schema validation

### Project Structure

```
src/
├── config/               # Configuration modules
│   ├── mongodb.ts        # MongoDB connection
│   └── postgres.ts       # PostgreSQL connection
├── middleware/           # Express middleware
│   ├── asyncHandler.ts   # Async error wrapper
│   ├── errorHandler.ts   # Global error handler
│   └── notFound.ts       # 404 handler
├── models/               # Mongoose schemas
│   ├── HeroSlide.ts
│   └── Blog.ts
├── routes/               # Route handlers
│   ├── hero.ts
│   ├── blog.ts
│   └── seo.ts
├── validation/           # Joi schemas
│   ├── heroValidation.ts
│   └── blogValidation.ts
└── index.ts              # Entry point
```

### API Design Principles

#### 1. **RESTful Design**
```
GET    /api/blogs       - List all blogs
GET    /api/blogs/:slug - Get single blog
POST   /api/blogs       - Create blog
PUT    /api/blogs/:id   - Update blog
DELETE /api/blogs/:id   - Delete blog
PATCH  /api/blogs/:id/publish - Toggle status
```

#### 2. **Consistent Response Format**
```json
{
  "success": true,
  "data": { /* payload */ }
}

{
  "success": false,
  "message": "Error description",
  "errors": ["Validation error 1", "Validation error 2"]
}
```

#### 3. **Error Handling Strategy**
```typescript
// Async wrapper to catch errors
export const asyncHandler = (fn: Function) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Centralized error handler
app.use(errorHandler);
```

### Database Design

#### MongoDB Schema Design

**Blog Model**
```typescript
{
  title: String,
  slug: String (indexed, unique),
  content: String,
  excerpt: String,
  featuredImage: String,
  metaTitle: String,
  metaDescription: String,
  status: Enum ['draft', 'published'],
  author: String,
  tags: [String] (indexed),
  readingTime: Number,
  publishedAt: Date,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

**Indexes**
- `slug`: Unique, for fast lookups by URL
- `status + publishedAt`: Compound index for listing published blogs
- `tags`: For filtering by tag
- `createdAt`: For sorting

**Hero Slide Model**
```typescript
{
  title: String,
  description: String,
  mediaUrl: String,
  mediaType: Enum ['image', 'video'],
  ctaText: String,
  ctaLink: String,
  displayOrder: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**
- Compound index on `displayOrder + isActive` for efficient querying

### Middleware Stack

#### Request Flow
```
Incoming Request
    │
    ├─> Helmet (Security headers)
    ├─> CORS (Cross-origin)
    ├─> Morgan (Logging)
    ├─> Compression (Gzip)
    ├─> Body Parser (JSON/URL-encoded)
    │
    ├─> Route Handler
    │   ├─> Validation (Joi)
    │   ├─> Business Logic
    │   └─> Database Operation
    │
    ├─> Response or Error
    │
    └─> Error Handler (if error)
```

### Validation Strategy

Using Joi for schema validation:
```typescript
export const validateBlog = (data: any) => {
  const schema = Joi.object({
    title: Joi.string().max(200).required(),
    slug: Joi.string().pattern(/^[a-z0-9-]+$/),
    content: Joi.string().required(),
    // ... more fields
  });
  
  return schema.validate(data, { abortEarly: false });
};
```

Benefits:
- Clear validation rules
- Detailed error messages
- Type coercion
- Custom validators

## SEO Implementation

### Meta Tags Strategy

#### Dynamic Meta Tags (React Helmet)
```tsx
<Helmet>
  <title>{blog.metaTitle || blog.title}</title>
  <meta name="description" content={blog.metaDescription} />
  <meta property="og:title" content={blog.metaTitle} />
  <meta property="og:description" content={blog.metaDescription} />
  <meta property="og:image" content={blog.featuredImage} />
  <link rel="canonical" href={canonicalUrl} />
</Helmet>
```

### Structured Data (JSON-LD)
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Blog Title",
  "author": { "@type": "Person", "name": "Author Name" },
  "datePublished": "2024-02-09",
  "image": "https://..."
}
```

### Sitemap Generation
Backend endpoint generates dynamic XML sitemap:
- Homepage (priority 1.0)
- Blog list page (priority 0.8)
- Individual blog posts (priority 0.6)

### URL Structure
- Clean, readable URLs: `/blog/my-blog-post`
- Slug auto-generation from title
- Slug uniqueness validation

## Security Considerations

### Implemented
1. **Helmet.js**: Security headers
2. **CORS**: Restricted origins in production
3. **Input Validation**: Joi schemas
4. **XSS Protection**: DOMPurify for HTML sanitization
5. **NoSQL Injection**: Mongoose escaping

### To Implement
1. **Authentication**: JWT tokens
2. **Rate Limiting**: Express-rate-limit
3. **CSRF Protection**: CSRF tokens for forms
4. **SQL Injection**: Parameterized queries (PostgreSQL)

## Performance Considerations

### Frontend
- Bundle size: ~200KB gzipped (target)
- First Contentful Paint: <1.5s
- Time to Interactive: <3s
- Lighthouse score: 90+

### Backend
- Response time: <100ms (database queries)
- Concurrent connections: 100+
- API rate limiting: 100 req/min per IP

### Caching Strategy
- Browser caching for static assets
- React Query cache for API responses
- MongoDB query result caching (future: Redis)

## Scalability Approach

### Horizontal Scaling
- Stateless backend (easy to replicate)
- Load balancer distribution
- Database replication (MongoDB replica sets)

### Vertical Scaling
- Connection pooling (MongoDB, PostgreSQL)
- Efficient indexing
- Query optimization

## Testing Strategy (Planned)

### Frontend
- Unit Tests: Jest + React Testing Library
- Integration Tests: Testing API integration
- E2E Tests: Cypress for critical user flows

### Backend
- Unit Tests: Jest for business logic
- Integration Tests: Supertest for API endpoints
- Database Tests: In-memory MongoDB

## Deployment Architecture

```
┌─────────────────┐
│   Vercel CDN    │ ← Frontend (Static)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Railway/Render  │ ← Backend API
└────────┬────────┘
         │
         ├─────────────────┐
         │                 │
┌────────▼────────┐ ┌──────▼──────┐
│  MongoDB Atlas  │ │   Supabase  │
│   (Primary DB)  │ │ (PostgreSQL)│
└─────────────────┘ └─────────────┘
```

## Trade-offs & Decisions

### 1. MongoDB vs PostgreSQL
**Choice**: MongoDB primary, PostgreSQL optional
**Reason**: Blog content is document-oriented; flexible schema
**Trade-off**: Less relational integrity, but better for CMS content

### 2. React Query vs Redux
**Choice**: React Query
**Reason**: Built for server state; less boilerplate
**Trade-off**: Less control over client state, but sufficient for this use case

### 3. Client-Side vs Server-Side Rendering
**Choice**: Client-side (CSR) with React
**Reason**: Time constraints; easier DevEx
**Future**: Migrate to Next.js for SSR/SSG

### 4. Authentication
**Choice**: Deferred for V1
**Reason**: Focus on core CMS functionality
**Impact**: Admin panel unprotected (acceptable for demo)

## Future Enhancements

### Phase 2
- JWT authentication
- Role-based access control
- Image upload (Cloudinary)
- Rich text editor (TinyMCE)

### Phase 3
- Next.js migration (SSR)
- Full-text search (Elasticsearch)
- Analytics dashboard
- Email notifications

### Phase 4
- Multi-tenancy
- Internationalization
- Content versioning
- A/B testing framework

---

**Document Version**: 1.0
**Last Updated**: February 2026
**Maintained By**: Development Team