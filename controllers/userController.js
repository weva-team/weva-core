const User = require('../models/User');

// Strict allowlist of fields safe to expose on public profile endpoints
const PUBLIC_USER_PROJECTION =
    'fullName githubHandle avatarUrl primaryRole skillLevel techStack weeklyHours workStyle status currentTeam reputationScore metrics certification';

const getUserProfile = async (req, res) => {
    try {
        const normalizedHandle = (req.params.githubHandle || '').trim().toLowerCase();

        if (!normalizedHandle) {
            return res.status(400).json({ message: 'Valid githubHandle is required' });
        }

        const user = await User.findOne({ githubHandle: normalizedHandle })
            .select(PUBLIC_USER_PROJECTION)
            .lean();

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json(user);
    } catch (error) {
        console.error('Error fetching user profile:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// @desc    Get all users for Dev User Switcher
// @route   GET /api/users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({})
            .select(PUBLIC_USER_PROJECTION)
            .sort({ createdAt: -1 })
            .lean()

        return res.status(200).json(users);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

const updateUserProfile = async (req, res) => {
    try {
        const normalizedHandle = (req.params.githubHandle || '').trim().toLowerCase();
        if (!normalizedHandle) {
            return res.status(400).json({ message: 'Valid githubHandle is required' });
        }

        const { fullName, avatarUrl, primaryRole, skillLevel, techStack, weeklyHours, workStyle } = req.body || {};
        const allowedUpdates = {};
        if (fullName !== undefined) allowedUpdates.fullName = fullName;
        if (avatarUrl !== undefined) allowedUpdates.avatarUrl = avatarUrl;
        if (primaryRole !== undefined) allowedUpdates.primaryRole = primaryRole;
        if (skillLevel !== undefined) allowedUpdates.skillLevel = skillLevel;
        if (techStack !== undefined) allowedUpdates.techStack = techStack;
        if (weeklyHours !== undefined) allowedUpdates.weeklyHours = weeklyHours;
        if (workStyle !== undefined) allowedUpdates.workStyle = workStyle;

        if (Object.keys(allowedUpdates).length === 0) {
            return res.status(400).json({ message: 'At least one update field is required' });
        }
        const updateUser = await User.findOneAndUpdate(
            { githubHandle: normalizedHandle },
            { $set: allowedUpdates },
            { new: true, runValidators: true }
        ).select(PUBLIC_USER_PROJECTION);

        if (!updateUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(updateUser);


    } catch (error) {
        console.error('Error updating user profile:', error);

        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Internal Server Error' });

    }
};

module.exports = {
    getUserProfile,
    getAllUsers,
    updateUserProfile
};
