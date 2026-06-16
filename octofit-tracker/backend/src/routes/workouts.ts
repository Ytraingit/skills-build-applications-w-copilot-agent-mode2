import { Router, Request, Response } from 'express';
import { Workout } from '../models';

const router = Router();

// GET all workouts
router.get('/', async (req: Request, res: Response) => {
  try {
    const workouts = await Workout.find()
      .populate('user', 'username email')
      .populate('likes', 'username');
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching workouts', error });
  }
});

// GET user workouts
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const workouts = await Workout.find({ user: req.params.userId })
      .populate('user', 'username email')
      .populate('likes', 'username');
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user workouts', error });
  }
});

// GET workouts by category
router.get('/category/:category', async (req: Request, res: Response) => {
  try {
    const workouts = await Workout.find({ category: req.params.category } as any)
      .populate('user', 'username email')
      .populate('likes', 'username');
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching workouts by category', error });
  }
});

// POST create workout
router.post('/', async (req: Request, res: Response) => {
  try {
    const { user, name, description, exercises, difficulty, category, estimatedDuration, isPublic } = req.body;

    if (!user || !name || !category) {
      res.status(400).json({ message: 'User, name, and category are required' });
      return;
    }

    const newWorkout = new Workout({
      user,
      name,
      description,
      exercises: exercises || [],
      difficulty,
      category,
      estimatedDuration,
      isPublic: isPublic || false,
    });

    await newWorkout.save();
    res.status(201).json({ message: 'Workout created', workout: newWorkout });
  } catch (error: any) {
    res.status(400).json({ message: 'Error creating workout', error: error.message });
  }
});

// PUT update workout
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const workout = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!workout) {
      res.status(404).json({ message: 'Workout not found' });
      return;
    }
    res.json({ message: 'Workout updated', workout });
  } catch (error) {
    res.status(500).json({ message: 'Error updating workout', error });
  }
});

// POST like workout
router.post('/:id/like', async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      res.status(400).json({ message: 'User ID is required' });
      return;
    }

    const workout = await Workout.findById(req.params.id);
    if (!workout) {
      res.status(404).json({ message: 'Workout not found' });
      return;
    }

    if (!workout.likes.includes(userId)) {
      workout.likes.push(userId);
      await workout.save();
    }

    res.json({ message: 'Workout liked', workout });
  } catch (error) {
    res.status(500).json({ message: 'Error liking workout', error });
  }
});

// DELETE workout
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const workout = await Workout.findByIdAndDelete(req.params.id);
    if (!workout) {
      res.status(404).json({ message: 'Workout not found' });
      return;
    }
    res.json({ message: 'Workout deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting workout', error });
  }
});

export default router;
