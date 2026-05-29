import { Router, Request, Response, NextFunction } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { users, insertUserSchema, updateUserSchema } from '../db/schema';

const router: Router = Router();

// Get all users
router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const allUsers = await db.select({
      id: users.id,
      email: users.email,
      name: users.name,
      createdAt: users.createdAt,
    }).from(users);
    
    res.json(allUsers);
  } catch (error) {
    next(error);
  }
});

// Get user by ID
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id as string);
    
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    
    const user = await db.query.users.findFirst({
      where: eq(users.id, id),
      columns: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    return res.json(user);
  } catch (error) {
    next(error);
    return;
  }
});

// Create user
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validationResult = insertUserSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: validationResult.error.errors 
      });
    }
    
    const { email, name, password } = validationResult.data;
    
    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, email),
    });
    
    if (existingUser) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    
    await db.insert(users).values({
      email,
      name,
      password,
    });
    
    // Fetch the created user
    const createdUser = await db.query.users.findFirst({
      where: eq(users.email, email),
      columns: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });
    
    res.status(201).json(createdUser);
    return;
  } catch (error) {
    next(error);
    return;
  }
});

// Update user
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id as string);
    
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    
    const validationResult = updateUserSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: validationResult.error.errors 
      });
    }
    
    await db.update(users)
      .set({ ...validationResult.data, updatedAt: new Date() })
      .where(eq(users.id, id));
    
    // Fetch the updated user
    const updatedUser = await db.query.users.findFirst({
      where: eq(users.id, id),
      columns: {
        id: true,
        email: true,
        name: true,
        updatedAt: true,
      },
    });
    
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(updatedUser);
    return;
  } catch (error) {
    next(error);
    return;
  }
});

// Delete user
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id as string);
    
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    
    // Check if user exists
    const existingUser = await db.query.users.findFirst({
      where: eq(users.id, id),
    });
    
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    await db.delete(users).where(eq(users.id, id));
    
    res.status(204).send();
    return;
  } catch (error) {
    next(error);
    return;
  }
});

export default router;
