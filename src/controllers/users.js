import { createUser, authenticateUser, getAllUsers  } from '../models/users.js';

import { getUserVolunteerProjects } from '../models/projects.js';

import bcrypt from 'bcrypt';

const saltRounds = 10;

// Display registration form
export function showUserRegistrationForm(req, res) {
    res.render('register', {
        title: 'Register'
    });
}

// Process registration form
export async function processUserRegistrationForm(req, res) {
    const { name, email, password } = req.body;

    try {
        const passwordHash = await bcrypt.hash(password, saltRounds);

        await createUser(name, email, passwordHash);

        req.flash('success', 'Registration successful. You can now log in.');

        return res.redirect('/login');

    } catch (error) {
        console.error('Registration error:', error);

        if (error.code === '23505') {
            req.flash('error', 'An account with this email already exists.');
        } else {
            req.flash('error', 'Unable to complete registration. Please try again.');
        }

        return res.redirect('/register');
    }
}

// Display login form
export function showLoginForm(req, res) {
    res.render('login', {
        title: 'Login'
    });
}

// Process login form
export async function processLoginForm(req, res) {
    const { email, password } = req.body;

    try {
        const user = await authenticateUser(email, password);

        if (user) {
            req.session.user = user;

            req.flash('success', 'Login successful!');

            if (res.locals.NODE_ENV === 'development') {
                console.log('User logged in:', user);
            }

            return res.redirect('/dashboard');;
        }

        req.flash('error', 'Invalid email or password.');
        return res.redirect('/login');

    } catch (error) {
        console.error('Error during login:', error);

        req.flash('error', 'An error occurred during login. Please try again.');

        return res.redirect('/login');
    }
}

// Process logout
export async function processLogout(req, res) {
    req.session.destroy((error) => {
        if (error) {
            console.error('Logout error:', error);
            return res.redirect('/');
        }

        res.redirect('/login');
    });
}

export function requireLogin(req, res, next) {
    if (!req.session || !req.session.user) {
        req.flash('error', 'You must be logged in to access that page.');
        return res.redirect('/login');
    }

    next();
}

export async function showDashboard(req, res) {
    const user = req.session.user;

    const volunteerProjects = await getUserVolunteerProjects(user.user_id);

    res.render('dashboard', {
        title: 'Dashboard',
        name: user.name,
        email: user.email,
        volunteerProjects
    });
}

/**
 * Middleware factory to require a specific user role.
 */
export function requireRole(role) {
    return (req, res, next) => {

        // Check if the user is logged in
        if (!req.session || !req.session.user) {
            req.flash('error', 'You must be logged in to access this page.');
            return res.redirect('/login');
        }

        // Check if the user has the required role
        if (req.session.user.role_name !== role) {
            req.flash('error', 'You do not have permission to access this page.');
            return res.redirect('/');
        }

        next();
    };
}

export async function showAllUsers(req, res) {
    try {
        const users = await getAllUsers();

        res.render('users', {
            title: 'Manage Users',
            users
        });
    } catch (error) {
        console.error('Error retrieving users:', error);
        req.flash('error', 'Unable to retrieve users.');
        return res.redirect('/dashboard');
    }
}