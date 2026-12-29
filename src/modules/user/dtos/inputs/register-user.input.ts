import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty } from 'class-validator';

@InputType()
export class RegisterUserInput {
  /**
   * Email of user
   *
   * @example jhonedoe@example.com
   * @type {string}
   * @memberof RegisterUserDto
   */
  @IsEmail() // this will be applied and enforced by class-validator
  @Field()
  email!: string;

  /**
   * Password for user
   *
   * @example abc@123
   * @type {string}
   * @memberof RegisterUserDto
   */
  @IsNotEmpty()
  @Field()
  password!: string;
}
