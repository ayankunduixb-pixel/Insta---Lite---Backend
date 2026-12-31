import mongoose from 'mongoose';
import Post from '../models/post.model.js';


/**
 * @route   POST /api/posts
 * @desc    Create a new post
 * @access  Private
 */
export const createPost = async (req, res, next) => {
    try {
        const user = req.user;
        const caption = req.body?.caption;
        const files = req.files || [];

        if (files.length === 0 && !caption) {
            return res.status(400).json({
                message: 'Please provide a caption or at least one media file'
            });
        }

        const media = files.map(file => ({
            url: `/uploads/${file.filename}`,
            mediaType: file.mimetype.startsWith('image/') ? 'image' : 'video'
        }));

        const post = await Post.create({
            user: user.id,
            caption,
            media
        });

        res.status(201).json({
            message: 'Post created successfully',
            data: {
                post
            }
        });
    } catch (error) {
        next(error);
    }
}


/**
 * @route   GET /api/posts
 * @desc    Get all posts of logged in user
 * @access  Private
 */
export const getPosts = async (req, res, next) => {
    try {
        const user = req.user;

        const posts = await Post.find({ user: user.id });

        res.status(200).json({
            message: 'Posts fetched successfully',
            data: {
                posts
            }
        });
    } catch (error) {
        next(error);
    }
}


/**
 * @route   GET /api/posts/:userId
 * @desc    Get all posts of a specific user
 * @access  Public
 */
export const getUserPosts = async (req, res, next) => {
    try {
        const userId = req.params.userId;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: 'Invalid user ID'
            });
        }

        const posts = await Post.find({ user: userId }).populate("user", "_id username");

        res.status(200).json({
            message: 'Posts fetched successfully',
            data: {
                posts
            }
        });
    } catch (error) {
        next(error);
    }
}