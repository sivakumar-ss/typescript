export interface User {
  readonly id: number;
  name: string;
  age?: number;
}

export default function Lab10T1(user: User){
  console.log(user.id);
  console.log(user.name);
  console.log(user.age);
}
