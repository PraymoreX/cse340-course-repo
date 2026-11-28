import express from 'express';

// Import controller functions
import { showHomePage } from './controllers/index.js';
import {
    showOrganizationsPage,
    showOrganizationDetailsPage,
    showNewOrganizationForm,
    processNewOrganizationForm,
    organizationValidation,
    showEditOrganizationForm,
    processEditOrganizationForm
} from './controllers/organizations.js';

import {
    showCategoriesPage,
    showCategoryDetailsPage,
    showAssignCategoriesForm,
    processAssignCategoriesForm,
    showNewCategoryForm,
    processNewCategoryForm,
    categoryValidation,
    showEditCategoryForm,
    processEditCategoryForm
} from './controllers/categories.js';

import { testErrorPage } from './controllers/errors.js';
import {
    showProjectsPage,
    showProjectDetailsPage,
    showNewProjectForm,
    processNewProjectForm,
    projectValidation,
    showEditProjectForm,
    processEditProjectForm
} from './controllers/projects.js';

// Create an Express router
const router = express.Router();

// Define application routes
router.get('/', showHomePage);
router.get('/organizations', showOrganizationsPage);
// Route for organization details page
router.get('/organization/:id', showOrganizationDetailsPage);
router.get('/new-organization', showNewOrganizationForm);
router.get(
    '/edit-organization/:id',
    showEditOrganizationForm
);
router.post(
    '/new-organization',
    organizationValidation,
    processNewOrganizationForm
);
router.post(
    '/edit-organization/:id',
    organizationValidation,
    processEditOrganizationForm
);


router.get('/projects', showProjectsPage);

router.get(
    '/edit-project/:id',
    showEditProjectForm
);

router.post(
    '/edit-project/:id',
    processEditProjectForm
);

router.get('/project/:id', showProjectDetailsPage);

router.get('/new-project', showNewProjectForm);

router.post(
    '/new-project',
    projectValidation,
    processNewProjectForm
);


router.get('/categories', showCategoriesPage);
router.get('/category/:id', showCategoryDetailsPage);
router.get(
    '/assign-categories/:projectId',
    showAssignCategoriesForm
);

router.get(
    '/new-category',
    showNewCategoryForm
);

router.post(
    '/new-category',
    categoryValidation,
    processNewCategoryForm
);

router.post(
    '/assign-categories/:projectId',
    processAssignCategoriesForm
);

router.get('/edit-category/:id', showEditCategoryForm);

router.post(
    '/edit-category/:id',
    categoryValidation,
    processEditCategoryForm
);

// Error handling route
router.get('/test-error', testErrorPage);


// Export the router
export default router;