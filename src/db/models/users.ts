import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model } from "sequelize";
import sequelize from "./sequelize";

class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  declare UserID: CreationOptional<number>;
  declare UserName: string;
  declare EmailID: string;
  declare Password: string;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare deletedAt?: CreationOptional<Date | null>;
}

User.init(
  {
    UserID: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    UserName: { type: DataTypes.STRING, allowNull: true },
    EmailID: { type: DataTypes.STRING, allowNull: true },
    Password: { type: DataTypes.STRING, allowNull: true },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    updatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    deletedAt: { type: DataTypes.DATE, allowNull: true, defaultValue: null },
  },
  {
    tableName: "users",
    sequelize,
    timestamps: true,
    paranoid: true,
  },
);

export default User;
