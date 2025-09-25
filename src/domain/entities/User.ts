export interface UserProps {
  id?: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  createdAt?: Date;
  updatedAt?: Date;
}

export class User {
  public readonly id?: string;
  public name: string;
  public email: string;
  public password: string;
  public role: 'user' | 'admin';
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(props: UserProps) {
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.password = props.password;
    this.role = props.role;
    this.createdAt = props.createdAt || new Date();
    this.updatedAt = props.createdAt || new Date();
  }
}
