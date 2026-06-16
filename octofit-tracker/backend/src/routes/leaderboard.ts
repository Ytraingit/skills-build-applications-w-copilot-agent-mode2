import { Router, Request, Response } from 'express';
import { Leaderboard } from '../models';

const router = Router();

// GET leaderboard for a team
router.get('/team/:teamId', async (req: Request, res: Response) => {
  try {
    const { period = 'weekly' } = req.query;
    const leaderboard = await Leaderboard.find({
      team: req.params.teamId,
      period: (period as string) || 'weekly',
    } as any)
      .populate('user', 'username email')
      .populate('team', 'name')
      .sort({ points: -1, rank: 1 });
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching leaderboard', error });
  }
});

// GET user leaderboard position
router.get('/:userId/position', async (req: Request, res: Response) => {
  try {
    const { teamId, period = 'weekly' } = req.query;
    const position = await Leaderboard.findOne({
      user: req.params.userId,
      team: teamId,
      period: (period as string) || 'weekly',
    } as any).populate('user', 'username email');
    res.json(position);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching leaderboard position', error });
  }
});

// POST create leaderboard entry
router.post('/', async (req: Request, res: Response) => {
  try {
    const { team, user, period = 'weekly' } = req.body;

    if (!team || !user) {
      res.status(400).json({ message: 'Team and user IDs are required' });
      return;
    }

    const newEntry = new Leaderboard({
      team,
      user,
      period,
    });

    await newEntry.save();
    res.status(201).json({ message: 'Leaderboard entry created', entry: newEntry });
  } catch (error: any) {
    res.status(400).json({ message: 'Error creating leaderboard entry', error: error.message });
  }
});

// PUT update leaderboard entry
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const entry = await Leaderboard.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!entry) {
      res.status(404).json({ message: 'Leaderboard entry not found' });
      return;
    }
    res.json({ message: 'Leaderboard entry updated', entry });
  } catch (error) {
    res.status(500).json({ message: 'Error updating leaderboard entry', error });
  }
});

// DELETE leaderboard entry
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const entry = await Leaderboard.findByIdAndDelete(req.params.id);
    if (!entry) {
      res.status(404).json({ message: 'Leaderboard entry not found' });
      return;
    }
    res.json({ message: 'Leaderboard entry deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting leaderboard entry', error });
  }
});

export default router;
