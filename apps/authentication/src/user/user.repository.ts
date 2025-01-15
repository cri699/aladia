import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { RegisterUserDto, IUserWithoutPassword } from '@app/common';

@Injectable()
export class UserRepository {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(createUserDto: RegisterUserDto): Promise<UserDocument> {
    const user = new this.userModel(createUserDto);
    return user.save();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email: email.toLowerCase() }).exec();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find().exec();
  }

  async exists(email: string): Promise<boolean> {
    const user = await this.userModel
      .exists({ email: email.toLowerCase() })
      .exec();
    return !!user;
  }

  toUserWithoutPassword(user: UserDocument): IUserWithoutPassword {
    const userObj = user.toObject();
    return {
      _id: userObj._id.toString(),
      email: userObj.email,
      name: userObj.name,
      createdAt: userObj.createdAt,
      updatedAt: userObj.updatedAt,
    };
  }
}
