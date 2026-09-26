import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.createTable("topics", {
    TopicID: {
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
    Name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Slug: {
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

  await queryInterface.addIndex("topics", ["Name"], {
    name: "idx_topics_name",
    unique: true,
  });
  await queryInterface.addIndex("topics", ["Slug"], {
    name: "idx_topics_slug",
    unique: true,
  });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.dropTable("topics");
}
