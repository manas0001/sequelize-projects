const Comments = require('./commentModel');
const Posts = require('./postModel');

Posts.hasMany(Comments);
Comments.belongsTo(Posts);

module.exports = {
  Comments,
  Posts,
};
