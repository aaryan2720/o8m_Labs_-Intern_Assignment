import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaImages, FaBlog, FaChartLine, FaCog } from 'react-icons/fa';

const AdminDashboard: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Giakaa CMS</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-giakaa-dark text-white py-8">
          <div className="container-custom">
            <h1 className="heading-2">CMS Admin Dashboard</h1>
            <p className="text-gray-300 mt-2">
              Manage your website content, hero slider, and blog posts
            </p>
          </div>
        </div>

        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Hero Slider Management */}
            <Link
              to="/admin/hero"
              className="card hover:transform hover:-translate-y-2 transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 text-giakaa-blue p-4 rounded-lg text-3xl">
                  <FaImages />
                </div>
                <div>
                  <h3 className="text-2xl font-bold group-hover:text-giakaa-blue transition-colors">
                    Hero Slider
                  </h3>
                  <p className="text-gray-600">Manage homepage slides</p>
                </div>
              </div>
              <p className="text-gray-600">
                Add, edit, or remove hero slider images and content
              </p>
            </Link>

            {/* Blog Management */}
            <Link
              to="/admin/blogs"
              className="card hover:transform hover:-translate-y-2 transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-green-100 text-green-600 p-4 rounded-lg text-3xl">
                  <FaBlog />
                </div>
                <div>
                  <h3 className="text-2xl font-bold group-hover:text-giakaa-blue transition-colors">
                    Blog Posts
                  </h3>
                  <p className="text-gray-600">Manage blog content</p>
                </div>
              </div>
              <p className="text-gray-600">
                Create, edit, and publish SEO-optimized blog posts
              </p>
            </Link>

            {/* Analytics */}
            <div className="card opacity-75 cursor-not-allowed">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-purple-100 text-purple-600 p-4 rounded-lg text-3xl">
                  <FaChartLine />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Analytics</h3>
                  <p className="text-gray-600">Coming soon</p>
                </div>
              </div>
              <p className="text-gray-600">
                View website analytics and performance metrics
              </p>
            </div>

            {/* Settings */}
            <div className="card opacity-75 cursor-not-allowed">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gray-100 text-gray-600 p-4 rounded-lg text-3xl">
                  <FaCog />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Settings</h3>
                  <p className="text-gray-600">Coming soon</p>
                </div>
              </div>
              <p className="text-gray-600">
                Configure website settings and preferences
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
            <div className="flex flex-wrap gap-4">
              <Link to="/admin/blogs/new" className="btn-primary">
                Create New Blog Post
              </Link>
              <Link to="/admin/hero" className="btn-secondary">
                Add Hero Slide
              </Link>
              <Link to="/blog" className="btn-secondary">
                View Public Site
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;