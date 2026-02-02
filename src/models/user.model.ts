import { prop, getModelForClass } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";

/**
 * Sample User Model using Typegoose
 * TimeStamps automatically adds createdAt and updatedAt
 */
export class User extends TimeStamps {
  @prop({ required: true, trim: true })
  public name!: string;

  @prop({ required: true, unique: true, lowercase: true, trim: true })
  public email!: string;

  @prop({ required: false, min: 1, max: 150 })
  public age?: number;

  @prop({ required: true, default: true })
  public isActive!: boolean;
}

export const UserModel = getModelForClass(User, {
  schemaOptions: {
    collection: "users",
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
});
