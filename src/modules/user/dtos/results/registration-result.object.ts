import { Field, createUnionType, ObjectType } from '@nestjs/graphql';
import { EmailAlreadyTakenError } from '../errors/email-already-taken-error.object';

@ObjectType()
export class UserRegistrationSuccess {
  @Field()
  message: string;
}

export const UserRegistrationResult = createUnionType({
  name: 'UserRegistrationResult',
  description: 'User registration result',
  types: () => [UserRegistrationSuccess, EmailAlreadyTakenError],
});
