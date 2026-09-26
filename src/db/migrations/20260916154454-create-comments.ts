import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.createTable("comments", {
    CommentID: {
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
    CommentableID: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    CommentableType: {
      allowNull: false,
      type: DataTypes.ENUM("question", "answer", "topic", "comment"),
    },
    Content: {
      type: DataTypes.STRING,
      allowNull: false,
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
    deletedAt: {
      allowNull: true,
      type: DataTypes.DATE,
      defaultValue: null,
    },
  });

  await queryInterface.addIndex("comments", ["CommentableType", "CommentableID"], {
    name: "idx_comments_commentable",
  });
  await queryInterface.addIndex("comments", ["UserID"], {
    name: "idx_comments_user_id",
  });
  await queryInterface.addIndex("comments", ["Content"], {
    name: "idx_comments_content_fulltext",
    type: "FULLTEXT",
  });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.dropTable("comments");
}
