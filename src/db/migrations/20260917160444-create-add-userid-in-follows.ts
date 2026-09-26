import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.addColumn("follows", "UserID", {
    allowNull: false,
    type: DataTypes.INTEGER,
    references: {
      model: "users",
      key: "UserID",
    },
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  });

  // 1. Prevent duplicate follows (Critical)
  await queryInterface.addIndex("follows", ["UserID", "FollowableID", "FollowableType"], {
    name: "uniq_user_followable",
    unique: true,
  });

  // 2. Fetch everything a specific user is following (their subscriptions)
  await queryInterface.addIndex("follows", ["UserID"], {
    name: "idx_follows_user_id",
  });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.removeIndex("follows", "idx_follows_user_id");
  await queryInterface.removeIndex("follows", "uniq_user_followable");
  await queryInterface.removeColumn("follows", "UserID");
}
