import * as React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingSpinner from './components/common/LoadingSpinner';

const { Suspense, lazy } = React;

const HomePage = lazy(() => import('./pages/HomePage'));
const BlogListPage = lazy(() => import('./pages/BlogListPage')); 
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminHero = lazy(() => import('./pages/admin/AdminHero'));
const AdminBlogList = lazy(() => import('./pages/admin/AdminBlogList'));
const AdminBlogEditor = lazy(() => import('./pages/admin/AdminBlogEditor'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return React.createElement(Router, null,
    React.createElement('div', { className: 'flex flex-col min-h-screen' },
      React.createElement(Navbar, null),
      React.createElement('main', { className: 'flex-grow' },
        React.createElement(Suspense, { 
          fallback: React.createElement(LoadingSpinner, { fullScreen: true }) 
        },
          React.createElement(Routes, null,
            React.createElement(Route, { path: '/', element: React.createElement(HomePage, null) }),
            React.createElement(Route, { path: '/blog', element: React.createElement(BlogListPage, null) }),
            React.createElement(Route, { path: '/blog/:slug', element: React.createElement(BlogDetailPage, null) }),
            React.createElement(Route, { path: '/admin', element: React.createElement(AdminDashboard, null) }),
            React.createElement(Route, { path: '/admin/hero', element: React.createElement(AdminHero, null) }),
            React.createElement(Route, { path: '/admin/blogs', element: React.createElement(AdminBlogList, null) }),
            React.createElement(Route, { path: '/admin/blogs/new', element: React.createElement(AdminBlogEditor, null) }),
            React.createElement(Route, { path: '/admin/blogs/edit/:id', element: React.createElement(AdminBlogEditor, null) }),
            React.createElement(Route, { path: '*', element: React.createElement(NotFoundPage, null) })
          )
        )
      ),
      React.createElement(Footer, null)
    )
  );
}

export default App;