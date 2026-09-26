import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.createTable("follows", {
    FollowID: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    // UserID: { // commented for testing purposes, will be added in a separate migration
    //   allowNull: false,
    //   type: DataTypes.INTEGER,
    //   references: {
    //     model: "users",
    //     key: "UserID",
    //   },
    //   onUpdate: "CASCADE",
    //   onDelete: "CASCADE",
    // },
    FollowableID: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    FollowableType: {
      allowNull: false,
      type: DataTypes.ENUM("question", "answer", "topic", "user"),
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

  // 1. Prevent duplicate follows (Critical)
  // await queryInterface.addIndex("follows", ["UserID", "FollowableID", "FollowableType"], {
  //   name: "uniq_user_followable",
  //   unique: true,
  // });

  // 2. Fetch all followers of a specific user, question, or topic
  await queryInterface.addIndex("follows", ["FollowableType", "FollowableID"], {
    name: "idx_follows_followable",
  });

  // 3. Fetch everything a specific user is following (their subscriptions)
  // await queryInterface.addIndex("follows", ["UserID"], {
  //   name: "idx_follows_user_id",
  // });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.dropTable("follows");
}
