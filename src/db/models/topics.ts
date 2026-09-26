import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model } from "sequelize";
import sequelize from "./sequelize";

class Topic extends Model<InferAttributes<Topic>, InferCreationAttributes<Topic>> {
  declare TopicID: CreationOptional<number>;
  declare UserID: number;
  declare Name: string;
  declare Slug: string;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare deletedAt?: CreationOptional<Date | null>;
}

Topic.init(
  {
    TopicID: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    UserID: { type: DataTypes.INTEGER, allowNull: false },
    Name: { type: DataTypes.STRING, allowNull: false },
    Slug: { type: DataTypes.STRING, allowNull: false },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    updatedAt: { type: DataTypes.DATE, allowNull: true, defaultValue: null },
    deletedAt: { type: DataTypes.DATE, allowNull: true, defaultValue: null },
  },
  {
    tableName: "topics",
    sequelize,
    timestamps: true,
    paranoid: true,
  },
);

export default Topic;
