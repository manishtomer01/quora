import User from "./users";
import Topic from "./topics";

export function setupAssociations(): void {
  // User <-> Topic (One-to-Many)
  User.hasMany(Topic, {
    foreignKey: "UserID",
    sourceKey: "UserID",
    as: "createdTopics",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Topic.belongsTo(User, {
    foreignKey: "UserID",
    targetKey: "UserID",
    as: "creator",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // Future associations can go here (Question, Answer, Like, Comment, Follow)
}
