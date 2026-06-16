import { Router, Request, Response } from 'express';
import { Team, User } from '../models';

const router = Router();

// GET all teams
router.get('/', async (req: Request, res: Response) => {
  try {
    const teams = await Team.find()
      .populate('owner', 'username email')
      .populate('members', 'username email');
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching teams', error });
  }
});

// GET team by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate('owner', 'username email')
      .populate('members', 'username email');
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    res.json(team);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching team', error });
  }
});

// POST create team
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, description, owner, isPublic } = req.body;

    if (!name || !owner) {
      res.status(400).json({ message: 'Team name and owner ID are required' });
      return;
    }

    const newTeam = new Team({
      name,
      description,
      owner,
      members: [owner],
      isPublic: isPublic || false,
    });

    await newTeam.save();
    res.status(201).json({ message: 'Team created', team: newTeam });
  } catch (error: any) {
    res.status(400).json({ message: 'Error creating team', error: error.message });
  }
});

// PUT update team
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    res.json({ message: 'Team updated', team });
  } catch (error) {
    res.status(500).json({ message: 'Error updating team', error });
  }
});

// POST add member to team
router.post('/:id/members', async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      res.status(400).json({ message: 'User ID is required' });
      return;
    }

    const team = await Team.findById(req.params.id);
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }

    if (!team.members.includes(userId)) {
      team.members.push(userId);
      await team.save();
    }

    res.json({ message: 'Member added to team', team });
  } catch (error) {
    res.status(500).json({ message: 'Error adding member', error });
  }
});

// DELETE team
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    res.json({ message: 'Team deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting team', error });
  }
});

export default router;
