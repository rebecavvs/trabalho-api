import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await prisma.task.findMany();
    res.json(tasks);
  } catch (err) { next(err); }
};

export const getTaskById = async (req, res, next) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: req.params.id }
    });
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) { next(err); }
};

export const createTask = async (req, res, next) => {
  try {
    const { title } = req.body;
    const task = await prisma.task.create({ data: { title } });
    res.status(201).json(task);
  } catch (err) { next(err); }
};

export const updateTask = async (req, res, next) => {
  try {
    const { title, completed } = req.body;
    const task = await prisma.task.update({
      where: { id: req.params.id },
      data: { title, completed }
    });
    res.json(task);
  } catch (err) { next(err); }
};

export const deleteTask = async (req, res, next) => {
  try {
    await prisma.task.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) { next(err); }
};
