const Comments = require('../model/commentModel');

const createComment = async (req, res) => {
  try {
    const { PostId, comment } = req.body;
    const addComment = await Comments.create({ PostId, comment });

    console.log('comment is created');
    res.status(201).json({ status: 'Success', comment: addComment });
  } catch (error) {
    console.log('Error in createcomment: ', error);
    res.status(500).send(error.message);
  }
};

const getComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const allComment = await Comments.findAll({
      where: {
        PostId: postId,
      },
    });
    if (allComment.length === 0) {
      console.log('Comments not found');
      return res.status(404).send('Comments not found');
    }
    console.log('Comments fetched');
    res.status(200).json({ status: 'Success', comments: allComment });
  } catch (error) {
    console.log('Error in getComments: ', error);
    res.status(500).send(error.message);
  }
};

module.exports = {
  createComment,
  getComments,
};
