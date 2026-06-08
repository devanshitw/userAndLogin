import userService from '../services/userService.js';

export const getUsers = async (req, res) => {
    const { page = 1, limit = 5, query } = req.query;
    const result = await userService.getUsers(page, limit, query);
    const { status, ...payload } = result;
    res.status(status).json(payload);
};

export const getUserById = async (req, res) => {
    const { id } = req.params;
    const result = await userService.getUserById(id);
    const { status, ...payload } = result;
    res.status(status).json(payload);
};

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body;
    const result = await userService.updateUser(id, name, email, age);
    const { status, ...payload } = result;
    res.status(status).json(payload);
};

export const deleteUser = async (req, res) => {
    const { id } = req.params;
    const result = await userService.deleteUser(id);
    const { status, ...payload } = result;
    res.status(status).json(payload);
};

export const createUser = async (req, res) => {
    const { name, email, age } = req.body;
    const result = await userService.createUser(name, email, age);
    const { status, ...payload } = result;
    res.status(status).json(payload);
};