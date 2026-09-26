import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.createTable("likes", {
    LikeID: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    UserID: {
      allowNull: false,
      type: DataTypes.INTEGER,
      references: {
        model: "users",
        key: "UserID",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    LikeableID: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    LikeableType: {
      allowNull: false,
      type: DataTypes.ENUM("question", "answer", "comment"),
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      allowNull: true,
      type: DataTypes.DATE,
      defaultValue: null,
    },
  });

  // 1. CRITICAL: Prevent duplicate likes from the same user on the same entity
  await queryInterface.addIndex("likes", ["UserID", "LikeableID", "LikeableType"], {
    name: "uniq_user_likeable",
    unique: true,
  });

  // 2. Count & list likes for a specific post/comment
  await queryInterface.addIndex("likes", ["LikeableType", "LikeableID"], {
    name: "idx_likes_likeable",
  });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.dropTable("likes");
}
