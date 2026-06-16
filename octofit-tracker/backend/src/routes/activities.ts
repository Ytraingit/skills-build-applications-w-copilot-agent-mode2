import { Router, Request, Response } from 'express';
import { Activity } from '../models';

const router = Router();

// GET all activities
router.get('/', async (req: Request, res: Response) => {
  try {
    const activities = await Activity.find()
      .populate('user', 'username email')
      .populate('team', 'name')
      .sort({ date: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching activities', error });
  }
});

// GET activities by user
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const activities = await Activity.find({ user: req.params.userId })
      .populate('user', 'username email')
      .populate('team', 'name')
      .sort({ date: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user activities', error });
  }
});

// GET activities by team
router.get('/team/:teamId', async (req: Request, res: Response) => {
  try {
    const activities = await Activity.find({ team: req.params.teamId })
      .populate('user', 'username email')
      .populate('team', 'name')
      .sort({ date: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching team activities', error });
  }
});

// POST create activity
router.post('/', async (req: Request, res: Response) => {
  try {
    const { user, type, duration, distance, calories, intensity, date, notes, team } = req.body;

    if (!user || !type || !duration) {
      res.status(400).json({ message: 'User, type, and duration are required' });
      return;
    }

    const newActivity = new Activity({
      user,
      type,
      duration,
      distance,
      calories,
      intensity,
      date: date || new Date(),
      notes,
      team,
    });

    await newActivity.save();
    res.status(201).json({ message: 'Activity created', activity: newActivity });
  } catch (error: any) {
    res.status(400).json({ message: 'Error creating activity', error: error.message });
  }
});

// PUT update activity
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!activity) {
      res.status(404).json({ message: 'Activity not found' });
      return;
    }
    res.json({ message: 'Activity updated', activity });
  } catch (error) {
    res.status(500).json({ message: 'Error updating activity', error });
  }
});

// DELETE activity
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);
    if (!activity) {
      res.status(404).json({ message: 'Activity not found' });
      return;
    }
    res.json({ message: 'Activity deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting activity', error });
  }
});

export default router;
