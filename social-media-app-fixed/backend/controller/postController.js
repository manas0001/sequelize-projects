const Posts = require('../model/postModel');

const createPost = async (req, res) => {
  try {
    const { link, description } = req.body;
    console.log(req.body.post);
    console.log(link, description);
    const post = await Posts.create({ link, description });
    console.log('Post is created');
    res.status(201).json({ status: 'Success', post: post });
  } catch (error) {
    console.log('Error in createPost: ', error);
    res.status(500).send(error.message);
  }
};

const getAllPost = async (req, res) => {
  try {
    const posts = await Posts.findAll();
    if (posts.length === 0) {
      console.log('Posts not found');
      return res.status(404).send('Posts not found');
    }
    console.log('Posts fetched');
    res.status(200).json({ status: 'Success', posts: posts });
  } catch (error) {
    console.log('Error in getAllPost: ', error);
    res.status(500).send(error.message);
  }
};

module.exports = {
  createPost,
  getAllPost,
};
